const prisma = require('../../prisma/client');
const bcrypt = require('bcryptjs');

const createUser = async (userBody) => {
    const hashedPassword = await bcrypt.hash(userBody.password, 8);

    return prisma.user.create({
        data: {
            name: userBody.name,
            email: userBody.email,
            password: hashedPassword
        }
    });
};

const getUserByEmail = async (email) => {
    return prisma.user.findUnique({
        where: {email}
    });
};

module.exports = {
    createUser,
    getUserByEmail
};