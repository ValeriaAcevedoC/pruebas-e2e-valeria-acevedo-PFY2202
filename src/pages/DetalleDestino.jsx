
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { obtenerOpcionesViaje } from '../services/opcionesViajeService.js'
import TarjetaVuelo from '../components/TarjetaVuelo.jsx'
import TarjetaHotel from '../components/TarjetaHotel.jsx'

function OpcionesViaje({ id }) {
  const [opciones, setOpciones] = useState(undefined)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controlador = new AbortController()

    obtenerOpcionesViaje(id, controlador.signal)
      .then((datos) => {
        if (!controlador.signal.aborted) setOpciones(datos)
      })
      .catch((error) => {
        if (!controlador.signal.aborted) setError(error.message)
      })

    return () => controlador.abort()
  }, [id])

  if (error) return <p role="alert">{error}</p>

  if (opciones === undefined) {
    return <p role="status">Cargando opciones de viaje…</p>
  }

  if (opciones === null) {
    return <p>No encontramos ese destino.</p>
  }

  return (
    <>
      <section>
        <h2>Vuelos</h2>

        {opciones.vuelos.length === 0 && (
          <p>No hay vuelos para este destino.</p>
        )}

        {opciones.vuelos.map((vuelo) => (
          <TarjetaVuelo key={vuelo.id} vuelo={vuelo} />
        ))}
      </section>

      <section>
        <h2>Hoteles</h2>

        {opciones.hoteles.length === 0 && (
          <p>No hay hoteles para este destino.</p>
        )}

        {opciones.hoteles.map((hotel) => (
          <TarjetaHotel key={hotel.id} hotel={hotel} />
        ))}
      </section>
    </>
  )
}

export default function DetalleDestino() {
  const { id } = useParams()

  return (
    <section className="detalle-destino">
      <Link to="/destinos">Volver a destinos</Link>
      <h1>Vuelos y hoteles</h1>
      <OpcionesViaje key={id} id={id} />
    </section>
  )
}
