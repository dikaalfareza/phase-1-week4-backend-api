const {status} = require('http-status');
const config = require('../config/config');
const logger = require('../config/logger');
const ApiError = require('../utils/ApiError');
const {Prisma} = require('@prisma/client');

const errorConverter = (err, req, res, next) => {
    let error = err;
    if (!(error instanceof ApiError)) {
        if (error.response) {
            const message = err.response.data.message || err.response.data;
            const statusCode = err.response.status;
            logger.info('handleAxiosError');
            error = new ApiError(statusCode, message, false, err.stack);
        } else if (err instanceof Prisma.PrismaClientKnownRequestError) {
            logger.info('handlePrismaError');
            error = handlePrismaClientError(err);
        } else if (err instanceof Prisma.PrismaClientInitializationError) {
            error = new ApiError(500, `Prisma Initialization Error: Database Connection Issues`, false, err.stack);
        } else if (err instanceof Prisma.PrismaClientValidationError) {
            logger.error(err.stack || err.message);
            error = new ApiError(500, `Prisma Validation Error: Invalid Input Data`, false, err.stack);
        } else {
            const statusCode = error.statusCode || 500;
            const message = error.message || status[statusCode];
            error = new ApiError(statusCode, message, false, err.stack);
        }
    }

    next(error)
};

const handlePrismaClientError = (err) => {
    switch (err.code) {
        case 'P2002':
            return new ApiError(400, `Duplicate field value: ${err.meta.target}`, true, err.stack);
        case 'P2014':
            return new ApiError(400, `Required relation violation: ${err.meta.target}`, true, err.stack);
        case 'P2025':
            return new ApiError(404, `Record not found: ${err.meta?.target || 'required record'}`, true, err.stack);
        case 'P2003':
            return new ApiError(400, `Invalid input data: ${err.meta.target}`, true, err.stack);
        default:
            return new ApiError(500, `Something went wrong: ${err.message}`, false, err.stack);
    }
};

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
    let {statusCode, message} = err;
    if (config.env === 'production' && !err.isOperational) {
        statusCode = status.INTERNAL_SERVER_ERROR;
        message = status[statusCode];
    }

    res.locals.errorMessage = err.message;

    const response = {
        code: statusCode, 
        message,
        ...(config.env === 'development' && {stack: err.stack}),
    } ;

    logger.error(err.stack || err.message);

    res.status(statusCode).send(response);
};

module.exports = {
    errorConverter,
    errorHandler
};