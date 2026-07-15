const { Router } = require('express');
const joyasRouter = require('./joyas.routes');

const router = Router();

router.get('/', (_req, res) => {
  res.json({
    message: 'API Tienda de Joyas',
    endpoints: {
      joyas: '/joyas?limits=3&page=2&order_by=stock_ASC',
      filtros: '/joyas/filtros?precio_min=25000&precio_max=30000&categoria=aros&metal=plata',
      crear: 'POST /joyas'
    }
  });
});

router.use('/joyas', joyasRouter);

module.exports = router;
