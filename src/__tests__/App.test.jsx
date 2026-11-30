
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";
import { invalidarCacheDestinos } from "../services/destinosService";

describe("Navegación principal de Rumbo Sur", () => {
  beforeEach(() => {
    window.location.hash = "#/";
    invalidarCacheDestinos();
    sessionStorage.clear();
  });

  test("Muestra correctamente la página de inicio", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: "Explora Chile con Rumbo Sur",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("navigation", {
        name: "Navegación principal",
      })
    ).toBeInTheDocument();
  });

  test("Permite navegar desde inicio hacia destinos", async () => {
    const usuario = userEvent.setup();

    render(<App />);

    await usuario.click(
      screen.getByRole("link", { name: "Destinos" })
    );

    expect(
      await screen.findByText("San Pedro de Atacama")
    ).toBeInTheDocument();
  });

  test("Permite consultar vuelos y hoteles de un destino", async () => {
    const usuario = userEvent.setup();

    render(<App />);

    await usuario.click(
      screen.getByRole("link", { name: "Destinos" })
    );

    await screen.findByText("San Pedro de Atacama");

    const destino = screen.getAllByRole("article").find(
      (articulo) =>
        within(articulo).queryByText("San Pedro de Atacama")
    );

    await usuario.click(
      within(destino).getByRole("link", {
        name: "Ver vuelos y hoteles",
      })
    );

    expect(
      await screen.findByText("Aerovía Sur")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Posada del Salar")
    ).toBeInTheDocument();

    await usuario.click(
      screen.getByRole("link", {
        name: "Volver a destinos",
      })
    );

    expect(
      await screen.findByText("San Pedro de Atacama")
    ).toBeInTheDocument();
  });

  test("Muestra una página de error ante rutas inexistentes", () => {
    window.location.hash = "#/ruta-inexistente";

    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: "Página no encontrada",
      })
    ).toBeInTheDocument();
  });
});
