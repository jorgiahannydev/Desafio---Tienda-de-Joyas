const { ApiError } = require('../errors/ApiError');
const { buildJoyasHateoas } = require('../helpers/hateoas');
const {
  validateJoyasQuery,
  validateFiltrosQuery,
  validateJoyaPayload
} = require('../helpers/validators');
const joyasModel = require('../models/joyas.model');

const listJoyas = async (query, baseUrl) => {
  const options = validateJoyasQuery(query);
  const { joyas, total } = await joyasModel.getJoyas(options);

  return buildJoyasHateoas(joyas, total, baseUrl, options.page, options.limits);
};

const filterJoyas = async (query) => {
  const filters = validateFiltrosQuery(query);
  return joyasModel.getJoyasByFilters(filters);
};

const findJoyaById = async (rawId) => {
  const id = Number(rawId);

  if (!Number.isInteger(id) || id <= 0) {
    throw new ApiError('El id debe ser un entero positivo', 400);
  }

  const joya = await joyasModel.getJoyaById(id);

  if (!joya) {
    throw new ApiError('Joya no encontrada', 404);
  }

  return joya;
};

const createJoya = async (body) => {
  const payload = validateJoyaPayload(body);
  return joyasModel.createJoya(payload);
};

module.exports = {
  listJoyas,
  filterJoyas,
  findJoyaById,
  createJoya
};
