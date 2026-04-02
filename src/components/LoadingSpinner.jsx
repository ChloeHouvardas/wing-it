export default function LoadingSpinner({ label = 'Loading…' }) {
  return (
    <div className="spinner-wrapper" role="status" aria-label={label}>
      <div className="spinner" />
      <span className="spinner-label">{label}</span>
    </div>
  )
}
