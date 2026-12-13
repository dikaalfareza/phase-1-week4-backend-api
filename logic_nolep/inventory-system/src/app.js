const express = require('express');
const router = require('./routes/v1/index');
const config = require('./config/config');
const morgan = require('./config/morgan');
const { errorConverter, errorHandler } = require('./middlewares/error');
const ApiError = require('./utils/ApiError');
const { status } = require('http-status');
const helmet = require('helmet');
const compression = require('compression');
const cors = require('cors');
const { jwtStrategy } = require('./config/passport');
const passport = require('passport');

const app = express();

if (config.env !== 'test') {
  app.use(morgan.successHandler);
  app.use(morgan.errorHandler);
}

app.use(helmet());

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(compression());

app.use(passport.initialize());
passport.use('jwt', jwtStrategy);

app.get('/', (req, res) => {
  res.send('hello world');
});

app.use('/v1', router);

app.use((req, res, next) => {
  next(new ApiError(status.NOT_FOUND, 'Not Found'));
});

app.use(errorConverter);

app.use(errorHandler);

module.exports = app;
