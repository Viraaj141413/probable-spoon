import { useEffect, useRef } from 'react'
import './LiveLogs.css'

function LiveLogs({ logs }) {
  const logsEndRef = useRef(null)

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])

  const getLevelClass = (level) => {
    switch (level) {
      case 'success': return 'log-success'
      case 'error': return 'log-error'
      case 'warning': return 'log-warning'
      case 'info': return 'log-info'
      default: return ''
    }
  }

  return (
    <div className="live-logs">
      <div className="logs-header">
        <h3>Live Logs</h3>
        <span className="log-count">{logs.length} entries</span>
      </div>
      
      <div className="logs-container">
        {logs.length === 0 ? (
          <div className="logs-empty">
            <p>No logs yet. Start a session to see real-time logs here.</p>
          </div>
        ) : (
          <div className="logs-content">
            {logs.map((log, index) => (
              <div key={index} className={`log-entry ${getLevelClass(log.level)}`}>
                <span className="log-time">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </span>
                <span className={`log-level ${log.level}`}>
                  {log.level.toUpperCase()}
                </span>
                <span className="log-message">{log.message}</span>
              </div>
            ))}
            <div ref={logsEndRef} />
          </div>
        )}
      </div>
    </div>
  )
}

export default LiveLogs
