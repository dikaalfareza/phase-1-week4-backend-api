const {status} = require('http-status');
const userService = require('./user.service');
const ApiError = require('../utils/ApiError');
const bcrypt = require('bcryptjs');

const loginUserWithEmailAndPassword = async (email, password) => {
    const user = await userService.getUserByEmail(email);
    if (!user) {
        throw new ApiError(status.UNAUTHORIZED, 'Incorrect email or password');
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
        throw new ApiError(status.UNAUTHORIZED, 'Incorrect email or password');     
    }

    return user;
}

module.exports = {
    loginUserWithEmailAndPassword,
}