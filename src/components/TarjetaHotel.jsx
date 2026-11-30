
import { formatoPrecio, formatoFecha } from '../utils/formatos.js'

export default function TarjetaHotel({ hotel }) {
  return (
    <article>
      <h3>{hotel.nombre}</h3>

      <p>Entrada: {formatoFecha.format(new Date(hotel.entrada))}</p>

      <p>Salida: {formatoFecha.format(new Date(hotel.salida))}</p>

      <p>Precio por noche: {formatoPrecio.format(hotel.precio)} CLP</p>

      <p>
        {hotel.disponibilidad > 0
          ? `${hotel.disponibilidad} habitaciones disponibles`
          : 'Sin habitaciones disponibles'}
      </p>
    </article>
  )
}
