const express = require('express');
const cors = require('cors');
const apiRouter = require('./routes');
const { requestLogger } = require('./middlewares/requestLogger');
const { notFound } = require('./middlewares/notFound');
const { errorHandler } = require('./middlewares/errorHandler');

const createApp = () => {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(requestLogger);
  app.use(apiRouter);
  app.use(notFound);
  app.use(errorHandler);

  return app;
};

module.exports = { createApp };
