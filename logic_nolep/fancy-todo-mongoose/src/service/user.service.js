const User = require('../models/user.model.js');
const Todo = require('../models/todo.model.js');

async function createUser({name, email, phone}) {
    return await User.create({name, email, phone});
}

async function getUsers() {
    return await User.find();
}

async function getUserById(id) {
    return await User.findById(id);
}

async function updateUser(id, data) {
    return await User.findByIdAndUpdate(id, data, {new: true, runValidators: true});
}

async function deleteUser(id) {
    await Todo.deleteMany({user: id});
    return await User.findByIdAndDelete(id);
}

module.exports = {createUser, getUsers, getUserById, updateUser, deleteUser};
