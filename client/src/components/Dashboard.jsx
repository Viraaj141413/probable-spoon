import './Dashboard.css'

function Dashboard({ sessions }) {
  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString()
  }

  const formatDuration = (ms) => {
    if (!ms) return '0s'
    const seconds = Math.floor(ms / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)

    if (hours > 0) {
      return `${hours}h ${minutes % 60}m`
    }
    if (minutes > 0) {
      return `${minutes}m ${seconds % 60}s`
    }
    return `${seconds}s`
  }

  return (
    <div className="dashboard">
      <h2>Session History</h2>
      
      {sessions.length === 0 ? (
        <div className="dashboard-empty">
          <p>No sessions yet. Start your first automation session above!</p>
        </div>
      ) : (
        <div className="sessions-grid">
          {sessions.map((session) => (
            <div key={session.id} className="session-card">
              <div className="session-header">
                <span className={`session-status ${session.status}`}>
                  {session.status}
                </span>
                <span className="session-action">{session.config.action}</span>
              </div>

              <div className="session-info">
                <div className="info-row">
                  <span className="label">Started:</span>
                  <span className="value">{formatDate(session.startTime)}</span>
                </div>
                <div className="info-row">
                  <span className="label">Duration:</span>
                  <span className="value">{formatDuration(session.duration)}</span>
                </div>
                <div className="info-row">
                  <span className="label">Instances:</span>
                  <span className="value">{session.config.instances}</span>
                </div>
              </div>

              <div className="session-results">
                <div className="result-item success">
                  <span className="result-value">{session.results.successful}</span>
                  <span className="result-label">Success</span>
                </div>
                <div className="result-item failed">
                  <span className="result-value">{session.results.failed}</span>
                  <span className="result-label">Failed</span>
                </div>
                <div className="result-item running">
                  <span className="result-value">{session.results.running}</span>
                  <span className="result-label">Running</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Dashboard
