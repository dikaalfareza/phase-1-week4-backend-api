const Todo = require('../models/todo.model.js');

async function createTodo({title, description, user}) {
    return await Todo.create({title, description, user});
}

async function getTodos() {
    return await Todo.find().populate('user');
}

async function getTodosByUserId(userId) {
    return await Todo.find({user: userId}).populate('user');
}

async function updateTodo(id, data) {
    return await Todo.findByIdAndUpdate(id, data, {new: true, runValidators: true});
}

async function deleteTodo(id) {
    return await Todo.findByIdAndDelete(id);
}

module.exports = {createTodo, getTodos, getTodosByUserId, updateTodo, deleteTodo};