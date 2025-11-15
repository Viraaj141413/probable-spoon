import { useState } from 'react'
import './SessionControl.css'

function SessionControl({ onStartSession }) {
  const [videoUrl, setVideoUrl] = useState('')
  const [action, setAction] = useState('views')
  const [instances, setInstances] = useState(5)
  const [proxies, setProxies] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!videoUrl.trim()) {
      alert('Please enter a video URL')
      return
    }

    const isYouTube = videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')
    const isTikTok = videoUrl.includes('tiktok.com')
    
    if (!isYouTube && !isTikTok) {
      alert('Please enter a valid YouTube or TikTok URL')
      return
    }

    const proxyList = proxies
      .split('\n')
      .map(p => p.trim())
      .filter(p => p && !p.includes('user:pass'))

    onStartSession({
      videoUrl: videoUrl.trim(),
      action,
      instances: parseInt(instances),
      proxies: proxyList
    })

    setVideoUrl('')
  }

  return (
    <div className="session-control">
      <h2>Start New Session</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="action">Action Type</label>
          <select 
            id="action"
            value={action} 
            onChange={(e) => setAction(e.target.value)}
          >
            <option value="views">Generate Views</option>
            <option value="likes">Generate Likes</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="videoUrl">Video URL (YouTube or TikTok)</label>
          <input
            id="videoUrl"
            type="text"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="https://youtube.com/watch?v=... or https://tiktok.com/@user/video/..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="instances">Concurrent Instances (1-100)</label>
          <input
            id="instances"
            type="number"
            min="1"
            max="100"
            value={instances}
            onChange={(e) => setInstances(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="proxies">
            Proxies (optional, one per line)
          </label>
          <textarea
            id="proxies"
            value={proxies}
            onChange={(e) => setProxies(e.target.value)}
            placeholder="http://proxy1.com:8080&#10;http://user:pass@proxy2.com:8080&#10;socks5://proxy3.com:1080"
            rows="4"
          />
        </div>

        <button type="submit" className="start-button">
          Start Automation
        </button>
      </form>
    </div>
  )
}

export default SessionControl
