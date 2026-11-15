const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    }, description: {
        type: String
    }, status: {
        type: String,
        enum: ['toDo', 'inProgress', 'Done'],
        default: 'toDo',
    }, user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
});

const Todo = mongoose.model('Todo', todoSchema);

module.exports = Todo;