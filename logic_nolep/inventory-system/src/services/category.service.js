const {status} = require('http-status');
const prisma = require('../../prisma/client');
const ApiError = require('../utils/ApiError');

const createCategory = async (categoryBody) => {
    return prisma.category.create({
        data: categoryBody
    });
};

const queryCategories = async () => {
    return prisma.category.findMany();
};

const getCategoryById = async (id) => {
    return prisma.category.findUnique({
        where: {
            id: id
        }
    });
};

const updateCategoryById = async (categoryId, categoryBody) => {
    const category = await getCategoryById(categoryId);
    if (!category) {
        throw new ApiError(status.NOT_FOUND, 'category not found');
    }

    const updatedCategory = await prisma.category.update({
        where: {
            id: categoryId
        }, 
        data: categoryBody
    });

    return updatedCategory;
}

const deleteCategoryById = async (categoryId) => {
    const category = await getCategoryById(categoryId);
    if (!category) {
        throw new ApiError(status.NOT_FOUND, 'category not found');
    }

    const deletedCategory = await prisma.category.delete({
        where: {
            id: categoryId
        }
    });

    return deletedCategory;
}

module.exports = {
    createCategory,
    queryCategories,
    getCategoryById,
    updateCategoryById,
    deleteCategoryById
};