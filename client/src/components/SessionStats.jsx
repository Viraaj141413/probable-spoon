import './SessionStats.css'

function SessionStats({ stats, onStop }) {
  const formatDuration = (ms) => {
    const seconds = Math.floor(ms / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)

    if (hours > 0) {
      return `${hours}h ${minutes % 60}m ${seconds % 60}s`
    }
    if (minutes > 0) {
      return `${minutes}m ${seconds % 60}s`
    }
    return `${seconds}s`
  }

  const progressPercentage = stats.results.total > 0
    ? Math.round(((stats.results.successful + stats.results.failed) / stats.results.total) * 100)
    : 0

  return (
    <div className="session-stats">
      <div className="stats-header">
        <h2>Current Session</h2>
        <span className={`status-badge ${stats.status}`}>
          {stats.status}
        </span>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Action</span>
          <span className="stat-value">{stats.config.action}</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Duration</span>
          <span className="stat-value">{formatDuration(stats.duration)}</span>
        </div>

        <div className="stat-card success">
          <span className="stat-label">Successful</span>
          <span className="stat-value">{stats.results.successful}</span>
        </div>

        <div className="stat-card error">
          <span className="stat-label">Failed</span>
          <span className="stat-value">{stats.results.failed}</span>
        </div>

        <div className="stat-card running">
          <span className="stat-label">Running</span>
          <span className="stat-value">{stats.results.running}</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Total</span>
          <span className="stat-value">{stats.results.total}</span>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-header">
          <span>Progress</span>
          <span>{progressPercentage}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {stats.status === 'running' && (
        <button className="stop-button" onClick={onStop}>
          Stop Session
        </button>
      )}
    </div>
  )
}

export default SessionStats
