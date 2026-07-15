const { Router } = require('express');
const {
  listJoyas,
  filterJoyas,
  findJoyaById,
  createJoya
} = require('../controllers/joyas.controller');

const router = Router();

router.get('/', listJoyas);
router.post('/', createJoya);
router.get('/filtros', filterJoyas);
router.get('/:id', findJoyaById);

module.exports = router;
