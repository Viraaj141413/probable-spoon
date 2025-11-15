const colors = require('colors');

class Logger {
  constructor(io) {
    this.io = io;
    this.logs = [];
    this.maxLogs = 1000;
  }

  _log(level, message, data = null, sessionId = null) {
    const entry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      data,
      sessionId
    };

    this.logs.push(entry);
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }

    const consoleMessage = `[${entry.timestamp}] [${level.toUpperCase()}] ${message}`;
    
    switch (level) {
      case 'info':
        console.log(colors.cyan(consoleMessage));
        break;
      case 'success':
        console.log(colors.green(consoleMessage));
        break;
      case 'warning':
        console.log(colors.yellow(consoleMessage));
        break;
      case 'error':
        console.log(colors.red(consoleMessage));
        break;
      default:
        console.log(consoleMessage);
    }

    if (this.io) {
      if (sessionId) {
        this.io.to(`session:${sessionId}`).emit('log', entry);
      } else {
        this.io.emit('log', entry);
      }
    }

    return entry;
  }

  info(message, data = null, sessionId = null) {
    return this._log('info', message, data, sessionId);
  }

  success(message, data = null, sessionId = null) {
    return this._log('success', message, data, sessionId);
  }

  warning(message, data = null, sessionId = null) {
    return this._log('warning', message, data, sessionId);
  }

  error(message, data = null, sessionId = null) {
    return this._log('error', message, data, sessionId);
  }

  getRecentLogs(limit = 100) {
    return this.logs.slice(-limit);
  }

  getSessionLogs(sessionId, limit = 100) {
    return this.logs
      .filter(log => log.sessionId === sessionId)
      .slice(-limit);
  }
}

module.exports = Logger;
