const {status} = require('http-status');
const catchAsync = require('../utils/catchAsync');
const ApiError = require('../utils/ApiError');
const {authService, tokenService, userService} = require('../services/index');

const register = catchAsync(async (req, res) => {
    const existingUser = await userService.getUserByEmail(req.body.email);
    if (existingUser) {
        throw new ApiError(status.BAD_REQUEST, 'email already taken');
    }

    const userCreated = await userService.createUser(req.body);
    const tokens = await tokenService.generateAuthTokens(userCreated);

    const publicUser = {
        id: userCreated.id,
        name: userCreated.name,
        email: userCreated.email,
        role: userCreated.role
    }

    res.status(status.CREATED).send({publicUser, tokens});
});

const login = catchAsync(async (req, res) => {
    const {email, password} = req.body;
    const user = await authService.loginUserWithEmailAndPassword(email, password);
    const tokens = await tokenService.generateAuthTokens(user);

    const publicUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    }

    res.send({publicUser, tokens});
});

module.exports = {
    register,
    login
};