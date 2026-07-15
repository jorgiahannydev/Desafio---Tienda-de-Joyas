const { config } = require('./config');
const { createApp } = require('./app');
const { connectDatabase } = require('./db/connection');

const startServer = async () => {
  try {
    await connectDatabase();

    const app = createApp();

    app.listen(config.port, config.host, () => {
      console.log(`Servidor escuchando en http://${config.host}:${config.port}`);
    });
  } catch (error) {
    console.error('No se pudo iniciar la aplicacion:', error.message);
    console.error('Verifica que PostgreSQL este en ejecucion y que las credenciales de .env sean correctas.');
    process.exit(1);
  }
};

startServer();
