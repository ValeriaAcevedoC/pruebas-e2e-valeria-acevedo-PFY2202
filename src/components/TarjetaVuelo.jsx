
import { formatoPrecio, formatoFecha } from '../utils/formatos.js'

export default function TarjetaVuelo({ vuelo }) {
  return (
    <article>
      <h3>{vuelo.aerolinea}</h3>

      <p>{vuelo.ruta}</p>

      <p>Fecha: {formatoFecha.format(new Date(vuelo.fecha))}</p>

      <p>Precio por persona: {formatoPrecio.format(vuelo.precio)} CLP</p>

      <p>
        {vuelo.disponibilidad > 0
          ? `${vuelo.disponibilidad} asientos disponibles`
          : 'Sin asientos disponibles'}
      </p>
    </article>
  )
}
