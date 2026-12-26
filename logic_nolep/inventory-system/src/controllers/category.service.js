const {status} = require('http-status');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const {categoryService} = require('../services/index');

const createCategory = catchAsync(async (req, res) => {
    const newCategory = await categoryService.createCategory(req.body);

    res.status(status.CREATED).send({
        status: status.CREATED,
        message: "create category success",
        data: newCategory
    });
});

const getCategories = catchAsync(async (req, res) => {
    const result = await categoryService.queryCategories();

    res.status(status.OK).send({
        status: status.OK,
        message: "get categories success",
        data: result
    });
});

const getCategory = catchAsync(async (req, res) => {
    const category = await categoryService.getCategoryById(req.params.categoryId);
    if (!category) {
        throw new ApiError(status.NOT_FOUND, 'category not found');
    }

    res.status(status.OK).send({
        status: status.OK,
        message: "get category success",
        data: category
    });
});

const updateCategory = catchAsync(async (req, res)=> {
    const updatedCategory = await categoryService.updateCategoryById(req.params.categoryId, req.body);

    res.status(status.OK).send({
        status: status.OK,
        message: "update category success",
        data: updatedCategory
    });
});

const deleteCategory = catchAsync(async (req, res) => {
    const deletedCategory = await categoryService.deleteCategoryById(req.params.categoryId);

    res.status(status.OK).send({
        status: status.OK,
        message: "delete category success",
        data: deletedCategory
    });
});

module.exports = {
    createCategory,
    getCategories,
    getCategory,
    updateCategory,
    deleteCategory
};

