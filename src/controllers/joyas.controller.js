const joyasService = require('../services/joyas.service');

const listJoyas = async (req, res, next) => {
  try {
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const hateoas = await joyasService.listJoyas(req.query, baseUrl);
    res.json(hateoas);
  } catch (error) {
    next(error);
  }
};

const filterJoyas = async (req, res, next) => {
  try {
    const joyas = await joyasService.filterJoyas(req.query);
    res.json(joyas);
  } catch (error) {
    next(error);
  }
};

const findJoyaById = async (req, res, next) => {
  try {
    const joya = await joyasService.findJoyaById(req.params.id);
    res.json(joya);
  } catch (error) {
    next(error);
  }
};

const createJoya = async (req, res, next) => {
  try {
    const joya = await joyasService.createJoya(req.body);
    res.status(201).json(joya);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listJoyas,
  filterJoyas,
  findJoyaById,
  createJoya
};
