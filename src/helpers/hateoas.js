const buildJoyasHateoas = (joyas, total, baseUrl, page, limits) => {
  const results = joyas.map((joya) => ({
    name: joya.nombre,
    href: `${baseUrl}/joyas/${joya.id}`
  }));

  const totalPages = limits ? Math.ceil(total / limits) : 1;

  return {
    totalJoyas: total,
    stockTotal: joyas.reduce((totalStock, joya) => totalStock + joya.stock, 0),
    page,
    totalPages,
    results
  };
};

module.exports = { buildJoyasHateoas };
