const { query } = require('../db/connection');

const withQueryError = async (operation, queryFn) => {
  try {
    return await queryFn();
  } catch (error) {
    error.message = `Fallo en ${operation}: ${error.message}`;
    throw error;
  }
};

const getJoyas = async ({ limits, page, order }) =>
  withQueryError('obtener joyas paginadas', async () => {
    const offset = (page - 1) * limits;
    const { rows } = await query(
      `
        SELECT id, nombre, categoria, metal, precio, stock, COUNT(*) OVER()::INT AS total
        FROM inventario
        ORDER BY ${order.field} ${order.direction}
        LIMIT $1 OFFSET $2
      `,
      [limits, offset]
    );

    const total = rows[0]?.total || 0;
    const joyas = rows.map(({ total: _total, ...joya }) => joya);

    return { joyas, total };
  });

const getJoyasByFilters = async ({ precioMin, precioMax, categoria, metal }) =>
  withQueryError('filtrar joyas', async () => {
    const filters = [];
    const values = [];

    if (precioMin !== undefined) {
      values.push(precioMin);
      filters.push(`precio >= $${values.length}`);
    }

    if (precioMax !== undefined) {
      values.push(precioMax);
      filters.push(`precio <= $${values.length}`);
    }

    if (categoria !== undefined) {
      values.push(categoria);
      filters.push(`categoria = $${values.length}`);
    }

    if (metal !== undefined) {
      values.push(metal);
      filters.push(`metal = $${values.length}`);
    }

    const where = filters.length ? `WHERE ${filters.join(' AND ')}` : '';
    const { rows } = await query(
      `
        SELECT id, nombre, categoria, metal, precio, stock
        FROM inventario
        ${where}
        ORDER BY id ASC
      `,
      values
    );

    return rows;
  });

const getJoyaById = async (id) =>
  withQueryError('obtener joya por id', async () => {
    const { rows } = await query(
      `
        SELECT id, nombre, categoria, metal, precio, stock
        FROM inventario
        WHERE id = $1
      `,
      [id]
    );

    return rows[0];
  });

const createJoya = async ({ nombre, categoria, metal, precio, stock }) =>
  withQueryError('insertar joya', async () => {
    const { rows } = await query(
      `
        INSERT INTO inventario (nombre, categoria, metal, precio, stock)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, nombre, categoria, metal, precio, stock
      `,
      [nombre, categoria, metal, precio, stock]
    );

    return rows[0];
  });

module.exports = {
  getJoyas,
  getJoyasByFilters,
  getJoyaById,
  createJoya
};
