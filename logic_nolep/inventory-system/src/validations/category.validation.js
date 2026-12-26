const Joi = require('joi');
const {uuid} = require('./custom.validation');

const createCategory = {
    body: Joi.object().keys({
        name: Joi.string().required()
    })
};

const getCategory = {
    params: Joi.object().keys({
        categoryId: Joi.string().custom(uuid).required()
    })
};

const updateCategory = {
    params: Joi.object().keys({
        categoryId: Joi.string().custom(uuid).required()
    }),
    body: Joi.object().keys({
        name: Joi.string()
    }).min(1)
};

const deleteCategory = {
    params: Joi.object().keys({
        categoryId: Joi.string().custom(uuid).required()
    })
};

module.exports = {
    createCategory,
    getCategory,
    updateCategory,
    deleteCategory
};