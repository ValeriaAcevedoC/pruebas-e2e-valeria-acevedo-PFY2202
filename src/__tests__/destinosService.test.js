
import { http, HttpResponse } from "msw";
import { server } from "../mocks/server";
import {
  obtenerDestinos,
  invalidarCacheDestinos,
} from "../services/destinosService";

const url = new URL("api/destinos", document.baseURI).href;

describe("Servicio de destinos", () => {
  beforeEach(() => {
    invalidarCacheDestinos();
    sessionStorage.clear();
  });

  test("Obtiene correctamente los destinos turísticos", async () => {
    const signal = new AbortController().signal;
    const destinos = await obtenerDestinos(signal);

    expect(destinos).toHaveLength(3);
    expect(destinos[0].nombre).toBe("San Pedro de Atacama");
    expect(destinos[0].pais).toBe("Chile");
  });

  test("Maneja correctamente un error 404", async () => {
    server.use(
      http.get(url, () => {
        return new HttpResponse(null, { status: 404 });
      })
    );

    await expect(
      obtenerDestinos(new AbortController().signal)
    ).rejects.toThrow("No se encontró el servicio de destinos.");
  });

  test("Maneja correctamente un error 500", async () => {
    server.use(
      http.get(url, () => {
        return new HttpResponse(null, { status: 500 });
      })
    );

    await expect(
      obtenerDestinos(new AbortController().signal)
    ).rejects.toThrow(
      "El servidor no pudo cargar los destinos. Intenta nuevamente."
    );
  });

  test("Rechaza respuestas con formato incorrecto", async () => {
    server.use(
      http.get(url, () => {
        return HttpResponse.json({ datos: "incorrectos" });
      })
    );

    await expect(
      obtenerDestinos(new AbortController().signal)
    ).rejects.toThrow(
      "El servicio devolvió los destinos en un formato incorrecto."
    );
  });

  test("Reutiliza los destinos almacenados en caché", async () => {
    let peticiones = 0;

    server.use(
      http.get(url, () => {
        peticiones++;

        return HttpResponse.json([
          {
            id: "santiago",
            nombre: "Santiago",
            pais: "Chile",
            actividades: ["Cerro San Cristóbal"],
          },
        ]);
      })
    );

    const primera = await obtenerDestinos(
      new AbortController().signal
    );

    const segunda = await obtenerDestinos(
      new AbortController().signal
    );

    expect(primera).toEqual(segunda);
    expect(peticiones).toBe(1);
  });
});
