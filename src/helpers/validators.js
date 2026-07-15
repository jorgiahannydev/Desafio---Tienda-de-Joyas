const { ApiError } = require('../errors/ApiError');

const ALLOWED_ORDER_FIELDS = ['id', 'nombre', 'categoria', 'metal', 'precio', 'stock'];
const ALLOWED_DIRECTIONS = ['ASC', 'DESC'];
const REQUIRED_JOYA_FIELDS = ['nombre', 'categoria', 'metal', 'precio', 'stock'];

const toPositiveInteger = (value, propertyName, defaultValue) => {
  if (value === undefined) return defaultValue;

  const number = Number(value);
  if (!Number.isInteger(number) || number <= 0) {
    throw new ApiError(`El parametro ${propertyName} debe ser un entero positivo`, 400);
  }

  return number;
};

const toNonNegativeInteger = (value, propertyName) => {
  if (value === undefined) return undefined;

  const number = Number(value);
  if (!Number.isInteger(number) || number < 0) {
    throw new ApiError(`El parametro ${propertyName} debe ser un entero mayor o igual a cero`, 400);
  }

  return number;
};

const requireNonEmptyString = (value, propertyName) => {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new ApiError(`El campo "${propertyName}" es obligatorio`, 400);
  }

  return value.trim();
};

const parseOrderBy = (orderBy = 'id_ASC') => {
  const parts = orderBy.split('_');
  if (parts.length !== 2) {
    throw new ApiError('El parametro order_by debe tener formato campo_ASC o campo_DESC', 400);
  }

  const [field, directionValue] = parts;
  const direction = directionValue.toUpperCase();

  if (!ALLOWED_ORDER_FIELDS.includes(field)) {
    throw new ApiError(`No se puede ordenar por la propiedad ${field}`, 400, {
      allowedFields: ALLOWED_ORDER_FIELDS
    });
  }

  if (!ALLOWED_DIRECTIONS.includes(direction)) {
    throw new ApiError('La direccion de ordenamiento debe ser ASC o DESC', 400);
  }

  return { field, direction };
};

const validateJoyasQuery = (query) => ({
  limits: toPositiveInteger(query.limits, 'limits', 10),
  page: toPositiveInteger(query.page, 'page', 1),
  order: parseOrderBy(query.order_by)
});

const validateFiltrosQuery = (query) => {
  const precioMin = toNonNegativeInteger(query.precio_min, 'precio_min');
  const precioMax = toNonNegativeInteger(query.precio_max, 'precio_max');

  if (precioMin !== undefined && precioMax !== undefined && precioMin > precioMax) {
    throw new ApiError('precio_min no puede ser mayor que precio_max', 400);
  }

  return {
    precioMin,
    precioMax,
    categoria: query.categoria,
    metal: query.metal
  };
};

/**
 * Valida campos obligatorios y tipos antes de cualquier insercion en inventario.
 */
const validateJoyaPayload = (body = {}) => {
  const missingFields = REQUIRED_JOYA_FIELDS.filter((field) => {
    const value = body[field];
    return value === undefined || value === null || value === '';
  });

  if (missingFields.length > 0) {
    throw new ApiError('Faltan campos obligatorios para crear la joya', 400, {
      requiredFields: REQUIRED_JOYA_FIELDS,
      missingFields
    });
  }

  const nombre = requireNonEmptyString(body.nombre, 'nombre');
  const categoria = requireNonEmptyString(body.categoria, 'categoria');
  const metal = requireNonEmptyString(body.metal, 'metal');
  const precio = toNonNegativeInteger(body.precio, 'precio');
  const stock = toNonNegativeInteger(body.stock, 'stock');

  if (precio === undefined) {
    throw new ApiError('El campo "precio" es obligatorio', 400);
  }

  if (stock === undefined) {
    throw new ApiError('El campo "stock" es obligatorio', 400);
  }

  return { nombre, categoria, metal, precio, stock };
};

module.exports = {
  validateJoyasQuery,
  validateFiltrosQuery,
  validateJoyaPayload
};
