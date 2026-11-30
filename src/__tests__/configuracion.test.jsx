
import { render, screen } from "@testing-library/react";

describe("Configuración del entorno de pruebas", () => {
  test("Renderiza correctamente un componente React", () => {
    render(<h1>Agencia de Viajes</h1>);

    expect(
      screen.getByRole("heading", { name: "Agencia de Viajes" })
    ).toBeInTheDocument();
  });
});
