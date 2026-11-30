
import { graphql, http, HttpResponse } from "msw";
import { server } from "../mocks/server";
import { obtenerOpcionesViaje } from "../services/opcionesViajeService";

const url = new URL("api/graphql", document.baseURI).href;

describe("Servicio GraphQL de opciones de viaje", () => {
  test("Obtiene vuelos y hoteles de un destino", async () => {
    const opciones = await obtenerOpcionesViaje(
      "atacama",
      new AbortController().signal
    );

    expect(opciones.vuelos).toHaveLength(1);
    expect(opciones.hoteles).toHaveLength(1);
    expect(opciones.vuelos[0].aerolinea).toBe("Aerovía Sur");
    expect(opciones.hoteles[0].nombre).toBe("Posada del Salar");
  });

  test("Retorna null cuando el destino no existe", async () => {
    const opciones = await obtenerOpcionesViaje(
      "destino-inexistente",
      new AbortController().signal
    );

    expect(opciones).toBeNull();
  });

  test("Maneja errores HTTP del servidor", async () => {
    server.use(
      http.post(url, () => {
        return new HttpResponse(null, { status: 500 });
      })
    );

    await expect(
      obtenerOpcionesViaje(
        "atacama",
        new AbortController().signal
      )
    ).rejects.toThrow(
      "No pudimos consultar las opciones de viaje (500)."
    );
  });

  test("Maneja errores de GraphQL", async () => {
    server.use(
      graphql.link(url).query("OpcionesDestino", () => {
        return HttpResponse.json({
          errors: [{ message: "Error de disponibilidad" }],
        });
      })
    );

    await expect(
      obtenerOpcionesViaje(
        "atacama",
        new AbortController().signal
      )
    ).rejects.toThrow(
      "No pudimos consultar la disponibilidad de vuelos y hoteles."
    );
  });

  test("Maneja respuestas sin datos", async () => {
    server.use(
      graphql.link(url).query("OpcionesDestino", () => {
        return HttpResponse.json({});
      })
    );

    await expect(
      obtenerOpcionesViaje(
        "atacama",
        new AbortController().signal
      )
    ).rejects.toThrow(
      "No pudimos consultar la disponibilidad de vuelos y hoteles."
    );
  });
});