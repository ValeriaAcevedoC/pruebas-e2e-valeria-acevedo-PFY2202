
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router";
import { graphql, http, HttpResponse } from "msw";
import { server } from "../mocks/server";
import DetalleDestino from "../pages/DetalleDestino";

const url = new URL("api/graphql", document.baseURI).href;

function renderizarPagina(id = "atacama") {
  return render(
    <MemoryRouter initialEntries={[`/destinos/${id}`]}>
      <Routes>
        <Route
          path="/destinos/:id"
          element={<DetalleDestino />}
        />
      </Routes>
    </MemoryRouter>
  );
}

describe("Página de detalle del destino", () => {
  test("Muestra el título y el estado de carga", async () => {
    renderizarPagina();

    expect(
      screen.getByRole("heading", { name: "Vuelos y hoteles" })
    ).toBeInTheDocument();

    expect(screen.getByRole("status")).toHaveTextContent(
      "Cargando opciones de viaje"
    );

    await screen.findByText("Aerovía Sur");
  });

  test("Muestra los vuelos y hoteles disponibles", async () => {
    renderizarPagina();

    expect(
      await screen.findByText("Aerovía Sur")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Posada del Salar")
    ).toBeInTheDocument();

    expect(
      screen.getByText("6 asientos disponibles")
    ).toBeInTheDocument();

    expect(
      screen.getByText("3 habitaciones disponibles")
    ).toBeInTheDocument();
  });

  test("Muestra un mensaje cuando el destino no existe", async () => {
    renderizarPagina("destino-inexistente");

    expect(
      await screen.findByText("No encontramos ese destino.")
    ).toBeInTheDocument();
  });

  test("Muestra un mensaje ante un error del servidor", async () => {
    server.use(
      http.post(url, () => {
        return new HttpResponse(null, { status: 500 });
      })
    );

    renderizarPagina();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "No pudimos consultar las opciones de viaje (500)."
    );
  });

  test("Muestra mensajes cuando no hay vuelos ni hoteles", async () => {
    server.use(
      graphql.link(url).query("OpcionesDestino", () => {
        return HttpResponse.json({
          data: {
            opcionesDestino: {
              vuelos: [],
              hoteles: [],
            },
          },
        });
      })
    );

    renderizarPagina();

    expect(
      await screen.findByText("No hay vuelos para este destino.")
    ).toBeInTheDocument();

    expect(
      screen.getByText("No hay hoteles para este destino.")
    ).toBeInTheDocument();
  });

  test("Muestra opciones sin disponibilidad", async () => {
    server.use(
      graphql.link(url).query("OpcionesDestino", () => {
        return HttpResponse.json({
          data: {
            opcionesDestino: {
              vuelos: [
                {
                  id: "vuelo-1",
                  aerolinea: "Aerovía Sur",
                  ruta: "Santiago a Calama",
                  fecha: "2027-02-10",
                  precio: 54990,
                  disponibilidad: 0,
                },
              ],
              hoteles: [
                {
                  id: "hotel-1",
                  nombre: "Posada del Salar",
                  entrada: "2027-02-10",
                  salida: "2027-02-13",
                  precio: 45900,
                  disponibilidad: 0,
                },
              ],
            },
          },
        });
      })
    );

    renderizarPagina();

    expect(
      await screen.findByText("Sin asientos disponibles")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Sin habitaciones disponibles")
    ).toBeInTheDocument();
  });

  test("Contiene un enlace para volver a destinos", async () => {
    renderizarPagina();

    expect(
      screen.getByRole("link", { name: "Volver a destinos" })
    ).toHaveAttribute("href", "/destinos");

    await screen.findByText("Aerovía Sur");
  });
});
