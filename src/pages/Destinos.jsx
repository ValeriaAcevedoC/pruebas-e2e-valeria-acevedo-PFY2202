
import { useDestinos } from '../hooks/useDestinos.js'
import TarjetaDestino from '../components/TarjetaDestino.jsx'

export default function Destinos() {
  const { destinos, cargando, error, reintentar } = useDestinos()

  return (
    <section>
      <h1>Destinos de viaje</h1>

      <button type="button" onClick={reintentar} disabled={cargando}>
        {error ? 'Reintentar' : 'Actualizar destinos'}
      </button>

      {cargando && (
        <p role="status">
          {destinos === null ? 'Cargando destinos…' : 'Actualizando destinos…'}
        </p>
      )}

      {error && <p role="alert">{error}</p>}

      {!cargando && !error && destinos?.length === 0 && (
        <p>No hay destinos disponibles.</p>
      )}

      {destinos?.map((destino) => (
        <TarjetaDestino key={destino.id} destino={destino} />
      ))}
    </section>
  )
}
