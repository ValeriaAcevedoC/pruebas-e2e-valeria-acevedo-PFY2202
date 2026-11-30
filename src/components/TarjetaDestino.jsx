
import { Link } from 'react-router'

export default function TarjetaDestino({ destino }) {
  return (
    <article>
      <h2>{destino.nombre}</h2>
      <p>{destino.pais}</p>

      <h3>Actividades</h3>

      <ul>
        {destino.actividades.map((actividad) => (
          <li key={actividad}>{actividad}</li>
        ))}
      </ul>

      <Link to={`/destinos/${destino.id}`}>
        Ver vuelos y hoteles
      </Link>
    </article>
  )
}
