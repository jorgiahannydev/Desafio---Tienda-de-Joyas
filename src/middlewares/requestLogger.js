const fs = require('fs/promises');
const path = require('path');

const logsDir = path.join(process.cwd(), 'logs');
const requestsLogPath = path.join(logsDir, 'requests.log');

const requestLogger = (req, _res, next) => {
  const timestamp = new Date().toISOString();
  const report = `[${timestamp}] ${req.method} ${req.originalUrl} - IP: ${req.ip}\n`;

  console.log(report.trim());

  fs.mkdir(logsDir, { recursive: true })
    .then(() => fs.appendFile(requestsLogPath, report))
    .catch((error) => {
      console.error(`[ERROR] No se pudo escribir el reporte de ruta: ${error.message}`);
    });

  next();
};

module.exports = { requestLogger };
