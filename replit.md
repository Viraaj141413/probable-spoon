# YouTube Automation Bot - Full-Stack Web Application

## Overview
An advanced YouTube automation tool with a modern web dashboard. Features real-time browser preview, live log streaming, multi-browser concurrent execution, IP rotation, and sophisticated human-like behavior simulation to avoid detection.

**Current State**: Full-stack web application with React frontend, Express backend, WebSocket real-time updates, and live browser preview streaming.

## Project Architecture

### Backend (`server/` and `automation/`)
- **Express Server** (`server/server.js`) - REST API and WebSocket server
- **Automation Service** (`automation/AutomationService.js`) - Job management and orchestration
- **Automation Job** (`automation/AutomationJob.js`) - Individual session execution with screenshot streaming
- **Browser Automation** (`automation/BrowserAutomation.js`) - Playwright browser control
- **Logger** (`server/Logger.js`) - Real-time log streaming via WebSocket

### Frontend (`client/`)
- **React + Vite** - Modern SPA with hot module reloading
- **Socket.IO Client** - Real-time communication with backend
- **Components**:
  - `SessionControl` - Start automation sessions with configuration
  - `BrowserPreview` - Live screenshot preview of running browser
  - `LiveLogs` - Real-time log viewer with color coding
  - `SessionStats` - Live metrics and progress tracking
  - `Dashboard` - Session history and analytics

### Legacy CLI
- **CLI Entry Point** (`index.js`) - Original command-line interface (still functional)
- **Python Alternative** (`main.py`) - Basic Python implementation

### Core Components
1. **Interactive CLI Interface**
   - Action selection (Views or Likes)
   - Video URL input with validation
   - Concurrent instance configuration (1-100 browsers)
   - Real-time progress tracking with colored output

2. **Multi-Browser System**
   - Concurrent headless browser instances
   - Independent execution per instance
   - Staggered start times to avoid detection
   - Proper resource cleanup

3. **IP Rotation**
   - Proxy pool management
   - Round-robin proxy distribution
   - Support for HTTP/HTTPS/SOCKS5 proxies
   - Authenticated proxy support

4. **Human-Like Behavior Simulation**
   - Random delays (2-8 seconds between actions)
   - Random mouse movements with curved paths
   - Realistic scroll behavior
   - Variable watch times (30-120 seconds)
   - Random viewport sizes
   - Rotating user agents

5. **Anti-Detection Features**
   - Stealth browser launch arguments
   - WebDriver property removal
   - AutomationControlled flag disabled
   - Randomized browser fingerprints
   - Natural interaction patterns

## Configuration
Configure via `.env` file (copy from `.env.example`):
- `PROXY_LIST` - Comma-separated list of proxies (optional)
  - Format: `http://proxy1.com:8080,http://user:pass@proxy2.com:8080,socks5://proxy3.com:1080`
  - Leave empty for direct connection

## How to Use

### Interactive Mode (Default)
Run `npm start` and follow the prompts:
1. Select action type (1 = Views, 2 = Likes)
2. Enter YouTube video URL
3. Specify number of concurrent instances (1-100)
4. Confirm and start automation

### Example Session
```
Select an action:
1) Generate Views
2) Generate Likes

Enter your choice: 1
Enter YouTube video URL: https://youtube.com/watch?v=xxxxx
How many concurrent instances?: 5

✓ Starting automation with 5 instances...
[Instance 1] ✓ View completed successfully!
[Instance 2] ✓ View completed successfully!
...
```

## Features

### Web Dashboard
- **Modern React UI** - Sleek dark theme with gradient accents
- **Real-Time Updates** - WebSocket-powered live data streaming
- **Browser Preview** - Live screenshot streaming from first browser instance
- **Live Logs** - Color-coded log viewer with auto-scroll
- **Session Management** - Start, stop, and track automation sessions
- **Session History** - View past sessions with detailed metrics
- **Responsive Design** - Works on desktop and tablet

### Automation Engine
- **Multi-Browser Execution**: Run 1-100 concurrent browser instances
- **Smart IP Rotation**: Automatic proxy rotation across instances
- **View Generation**: Simulates realistic video watching (30-120 sec)
- **Like Generation**: Attempts to click like button on YouTube videos
- **Human-Like Behavior**: Random delays, mouse movements, scrolling
- **Stealth Mode**: Advanced anti-detection techniques
- **Batch Processing**: Processes browsers in batches of 15 for stability
- **Error Handling**: Graceful failure recovery and reporting

### Technical Features
- **WebSocket Communication**: Real-time bidirectional updates
- **Screenshot Streaming**: JPEG frames streamed at ~0.5 FPS
- **Job Management**: In-memory session tracking with event emission
- **Structured Logging**: Timestamp, level, and session-scoped logs
- **Proxy Support**: HTTP, HTTPS, SOCKS5 with authentication

## System Dependencies
- Node.js 20
- Playwright with Chromium browser
- System libraries: X11, Mesa, Cairo, Pango, ALSA

## Recent Changes
- **2025-11-14**: Transformed into full-stack web application
  - Built React frontend with Vite and Socket.IO
  - Created Express backend with REST API and WebSocket server
  - Refactored Playwright automation into reusable service architecture
  - Implemented real-time log streaming via WebSocket
  - Added live browser preview with screenshot streaming
  - Created session management system with job orchestration
  - Built responsive dashboard with session history
  - Installed Express, Socket.IO, CORS dependencies
  - Configured dual workflows: backend (port 3000) and frontend (port 5000)
  - Enhanced automation with event-driven architecture

## How to Use

### Web Dashboard (Recommended)
1. The app automatically starts when you open the Replit
2. Access the web interface at the preview URL
3. Fill out the session control form:
   - Select action type (Views or Likes)
   - Enter YouTube video URL
   - Set number of concurrent instances (1-100)
   - Optionally add proxies (one per line)
4. Click "Start Automation"
5. Watch real-time progress:
   - Live browser preview (first instance)
   - Real-time logs with color coding
   - Session metrics and progress bar
6. View session history in the dashboard below

### Optional: Proxy Configuration
You can configure proxies in two ways:

**Method 1: Via Web UI**
- Enter proxies directly in the "Proxies" textarea when starting a session
- Format: One proxy per line
- Example:
  ```
  http://proxy1.com:8080
  http://user:pass@proxy2.com:8080
  socks5://proxy3.com:1080
  ```

**Method 2: Via Environment Variable**
1. Click the "Secrets" tab (lock icon) in Replit
2. Add a secret named `PROXY_LIST`
3. Value format: `http://proxy1.com:8080,http://user:pass@proxy2.com:8080`

### Legacy CLI Mode
You can still use the original CLI interface:
```bash
node index.js
```

## API Endpoints

### REST API
- `GET /api/health` - Server health check
- `POST /api/sessions/start` - Start new automation session
- `POST /api/sessions/:id/stop` - Stop running session
- `GET /api/sessions/:id` - Get session details
- `GET /api/sessions` - List all sessions

### WebSocket Events
**Client → Server:**
- `subscribe:session` - Subscribe to session updates

**Server → Client:**
- `log` - New log entry
- `preview:frame` - Browser screenshot frame (Base64 JPEG)
- `session:start` - Session started
- `session:update` - Session metrics updated
- `session:complete` - Session finished
- `instance:start` - Browser instance started
- `instance:success` - Instance completed successfully
- `instance:failed` - Instance failed

## Notes
- The first browser instance runs in non-headless mode for preview streaming
- All other instances run in headless mode for performance
- Proxy configuration is optional (works without proxies)
- Browser preview updates approximately every 2 seconds
- Designed for educational and research purposes only
- Legacy CLI and Python implementations are still available
