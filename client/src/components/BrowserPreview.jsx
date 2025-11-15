import './BrowserPreview.css'

function BrowserPreview({ frame }) {
  return (
    <div className="browser-preview">
      <div className="preview-header">
        <h3>Live Browser Preview</h3>
        <span className={`status-indicator ${frame ? 'active' : 'inactive'}`}>
          {frame ? 'Live' : 'Waiting...'}
        </span>
      </div>
      
      <div className="preview-container">
        {frame ? (
          <img 
            src={`data:image/jpeg;base64,${frame}`} 
            alt="Browser preview"
            className="preview-image"
          />
        ) : (
          <div className="preview-placeholder">
            <div className="placeholder-content">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
              <p>Start a session to see live browser preview</p>
              <span>The first browser instance will be shown here</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default BrowserPreview
