import { Link } from 'react-router-dom'
import { useDiscoveryLog } from '../hooks/useDiscoveryLog'
import BirdCard from '../components/BirdCard'

export default function DiscoveryLog() {
  const { discoveredBirds, count, clearLog } = useDiscoveryLog()
  const total = 20

  return (
    <div className="discovery">
      <div className="discovery__header">
        <Link to="/" className="back-link">← Back</Link>
        <h1 className="discovery__title">Discovery Log</h1>
        <p className="discovery__count">{count} / {total} birds discovered</p>
      </div>

      {discoveredBirds.length === 0 ? (
        <div className="discovery__empty">
          <p>No birds discovered yet.</p>
          <p>Play a quiz to start filling your log!</p>
          <Link to="/setup" className="btn btn-primary">Play now</Link>
        </div>
      ) : (
        <div className="discovery__grid">
          {discoveredBirds.map((bird) => (
            <BirdCard key={bird.id} bird={bird} size="md" showScientific />
          ))}
        </div>
      )}

      {discoveredBirds.length > 0 && (
        <button className="btn btn-outline btn-sm" onClick={clearLog} style={{ marginTop: '2rem' }}>
          Clear log
        </button>
      )}
    </div>
  )
}
