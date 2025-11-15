const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const path = require('path');
const AutomationService = require('../automation/AutomationService');
const Logger = require('./Logger');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client/dist')));

const logger = new Logger(io);
const automationService = new AutomationService(logger, io);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() });
});

app.post('/api/sessions/start', async (req, res) => {
  try {
    const { videoUrl, action, instances, proxies } = req.body;
    
    if (!videoUrl || !action || !instances) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const sessionId = await automationService.startSession({
      videoUrl,
      action,
      instances: parseInt(instances),
      proxies: proxies || []
    });

    res.json({ sessionId, status: 'started' });
  } catch (error) {
    logger.error('Failed to start session', error.message);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/sessions/:id/stop', async (req, res) => {
  try {
    const { id } = req.params;
    await automationService.stopSession(id);
    res.json({ status: 'stopped' });
  } catch (error) {
    logger.error('Failed to stop session', error.message);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/sessions/:id', (req, res) => {
  const { id } = req.params;
  const session = automationService.getSession(id);
  
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }
  
  res.json(session);
});

app.get('/api/sessions', (req, res) => {
  const sessions = automationService.getAllSessions();
  res.json(sessions);
});

io.on('connection', (socket) => {
  logger.info('Client connected', socket.id);
  
  socket.on('disconnect', () => {
    logger.info('Client disconnected', socket.id);
  });
  
  socket.on('subscribe:session', (sessionId) => {
    socket.join(`session:${sessionId}`);
    logger.info('Client subscribed to session', sessionId);
  });
});

const PORT = process.env.PORT || 3000;
const HOST = process.env.NODE_ENV === 'production' ? '0.0.0.0' : 'localhost';

server.listen(PORT, HOST, () => {
  logger.info(`Server running on http://${HOST}:${PORT}`);
});

module.exports = server;
