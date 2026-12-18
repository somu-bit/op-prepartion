export default function ProgressBar({ value = 0, color = 'orange', height = 7 }) {
  const safe = Math.max(0, Math.min(100, Number(value) || 0))
  return <div className="progress-track" style={{ height }}><div className={`progress-fill ${color}`} style={{ width: `${safe}%` }} /></div>
}
