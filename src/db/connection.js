const { Pool } = require('pg');
const { config } = require('../config');

const pool = new Pool({
  host: config.db.host,
  port: config.db.port,
  database: config.db.database,
  user: config.db.user,
  password: config.db.password
});

/**
 * Verifica la conexion con PostgreSQL de forma independiente al arranque del servidor HTTP.
 * Emite un mensaje claro solo cuando la base de datos responde correctamente.
 */
const connectDatabase = async () => {
  const client = await pool.connect();

  try {
    await client.query('SELECT 1');
    console.log(
      `Base de datos conectada correctamente (${config.db.database}@${config.db.host}:${config.db.port})`
    );
  } finally {
    client.release();
  }
};

/**
 * Ejecuta consultas encapsulando errores de PostgreSQL para facilitar el manejo en capas superiores.
 */
const query = async (text, values = []) => {
  try {
    return await pool.query({ text, values });
  } catch (error) {
    const dbError = new Error(`Error al consultar la base de datos: ${error.message}`);
    dbError.statusCode = 500;
    dbError.cause = error;
    throw dbError;
  }
};

module.exports = {
  pool,
  query,
  connectDatabase
};
