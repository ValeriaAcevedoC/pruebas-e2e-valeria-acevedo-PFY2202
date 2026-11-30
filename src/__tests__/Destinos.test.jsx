
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { http, HttpResponse } from "msw";
import { server } from "../mocks/server";
import Destinos from "../pages/Destinos";
import { invalidarCacheDestinos } from "../services/destinosService";

const url = new URL("api/destinos", document.baseURI).href;

function renderizarPagina() {
  return render(
    <MemoryRouter>
      <Destinos />
    </MemoryRouter>
  );
}

describe("Página de destinos turísticos", () => {
  beforeEach(() => {
    invalidarCacheDestinos();
    sessionStorage.clear();
  });

  test("Muestra el título y el estado de carga", async () => {
    renderizarPagina();

    expect(
      screen.getByRole("heading", {
        name: "Destinos de viaje",
      })
    ).toBeInTheDocument();

    expect(screen.getByRole("status")).toHaveTextContent(
      "Cargando destinos"
    );

    expect(
      screen.getByRole("button", {
        name: "Actualizar destinos",
      })
    ).toBeDisabled();

    await screen.findByText("San Pedro de Atacama");
  });

  test("Muestra los destinos obtenidos desde la API", async () => {
    renderizarPagina();

    expect(
      await screen.findByText("San Pedro de Atacama")
    ).toBeInTheDocument();

    expect(screen.getAllByRole("article")).toHaveLength(3);

    expect(
      screen.getAllByRole("link", {
        name: "Ver vuelos y hoteles",
      })
    ).toHaveLength(3);
  });

  test("Muestra un mensaje cuando no existen destinos", async () => {
    server.use(
      http.get(url, () => HttpResponse.json([]))
    );

    renderizarPagina();

    expect(
      await screen.findByText("No hay destinos disponibles.")
    ).toBeInTheDocument();
  });

  test("Permite reintentar después de un error", async () => {
    const usuario = userEvent.setup();

    server.use(
      http.get(url, () => {
        return new HttpResponse(null, { status: 404 });
      })
    );

    renderizarPagina();

    expect(await screen.findByRole("alert")).toBeInTheDocument();

    server.resetHandlers();

    await usuario.click(
      screen.getByRole("button", { name: "Reintentar" })
    );

    expect(
      await screen.findByText("San Pedro de Atacama")
    ).toBeInTheDocument();

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  test("Permite actualizar los destinos", async () => {
    const usuario = userEvent.setup();

    renderizarPagina();

    await screen.findByText("San Pedro de Atacama");

    server.use(
      http.get(url, () =>
        HttpResponse.json([
          {
            id: "santiago",
            nombre: "Santiago",
            pais: "Chile",
            actividades: ["Cerro San Cristóbal"],
          },
        ])
      )
    );

    await usuario.click(
      screen.getByRole("button", {
        name: "Actualizar destinos",
      })
    );

    expect(
      await screen.findByText("Santiago")
    ).toBeInTheDocument();

    expect(
      screen.queryByText("San Pedro de Atacama")
    ).not.toBeInTheDocument();
  });
});
