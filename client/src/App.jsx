import { useState, useEffect } from 'react'
import { io } from 'socket.io-client'
import Dashboard from './components/Dashboard'
import SessionControl from './components/SessionControl'
import LiveLogs from './components/LiveLogs'
import BrowserPreview from './components/BrowserPreview'
import SessionStats from './components/SessionStats'
import './App.css'

function App() {
  const [socket, setSocket] = useState(null)
  const [currentSession, setCurrentSession] = useState(null)
  const [sessions, setSessions] = useState([])
  const [logs, setLogs] = useState([])
  const [previewFrame, setPreviewFrame] = useState(null)
  const [sessionStats, setSessionStats] = useState(null)

  useEffect(() => {
    const socketUrl = window.location.hostname === 'localhost' 
      ? 'http://localhost:3000'
      : window.location.origin

    const newSocket = io(socketUrl)
    setSocket(newSocket)

    newSocket.on('connect', () => {
      console.log('Connected to server')
      if (currentSession) {
        newSocket.emit('subscribe:session', currentSession)
      }
    })

    newSocket.on('disconnect', () => {
      console.log('Disconnected from server')
    })

    newSocket.on('log', (log) => {
      setLogs(prev => [...prev.slice(-499), log])
    })

    newSocket.on('preview:frame', ({ frame }) => {
      setPreviewFrame(frame)
    })

    newSocket.on('session:start', (data) => {
      setSessionStats(data)
    })

    newSocket.on('session:update', (data) => {
      setSessionStats(data)
    })

    newSocket.on('session:complete', (data) => {
      setSessionStats(data)
      fetchSessions()
    })

    newSocket.on('instance:start', () => {
      // Handle instance start
    })

    newSocket.on('instance:success', () => {
      // Handle instance success
    })

    newSocket.on('instance:failed', () => {
      // Handle instance failure
    })

    fetchSessions()

    return () => {
      newSocket.close()
    }
  }, [])

  const fetchSessions = async () => {
    try {
      const response = await fetch('/api/sessions')
      const data = await response.json()
      setSessions(data)
    } catch (error) {
      console.error('Failed to fetch sessions:', error)
    }
  }

  const handleStartSession = async (config) => {
    try {
      const response = await fetch('/api/sessions/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(config)
      })

      const data = await response.json()
      setCurrentSession(data.sessionId)
      setLogs([])
      setPreviewFrame(null)
      
      if (socket) {
        if (socket.connected) {
          socket.emit('subscribe:session', data.sessionId)
        } else {
          socket.once('connect', () => {
            socket.emit('subscribe:session', data.sessionId)
          })
        }
      }

      fetchSessions()
    } catch (error) {
      console.error('Failed to start session:', error)
      alert('Failed to start session: ' + error.message)
    }
  }

  const handleStopSession = async (sessionId) => {
    try {
      await fetch(`/api/sessions/${sessionId}/stop`, {
        method: 'POST'
      })
      fetchSessions()
    } catch (error) {
      console.error('Failed to stop session:', error)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>YouTube Automation Bot</h1>
        <p className="subtitle">Advanced Multi-Browser Automation Dashboard</p>
      </header>

      <div className="app-content">
        <div className="control-section">
          <SessionControl onStartSession={handleStartSession} />
          {sessionStats && (
            <SessionStats stats={sessionStats} onStop={() => handleStopSession(currentSession)} />
          )}
        </div>

        <div className="main-section">
          <div className="preview-section">
            <BrowserPreview frame={previewFrame} />
          </div>
          
          <div className="logs-section">
            <LiveLogs logs={logs} />
          </div>
        </div>

        <div className="dashboard-section">
          <Dashboard sessions={sessions} />
        </div>
      </div>
    </div>
  )
}

export default App
