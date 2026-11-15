const todoService = require('../service/todo.service.js');

async function createTodo(req, res) {
    try {
        const {title, description, user} = req.body;
        const newTodo = await todoService.createTodo({title, description, user});
        return res.status(201).json({message: 'Berhasil menambahkan todo baru!', data: newTodo});
    } catch (error) {
        if (error.name === 'CastError') return res.status(400).json({message: 'Format ID tidak valid'});
        return res.status(500).json({message: 'Gagal menambahkan todo baru!', error: error.message});
    }
}

async function getTodos(req, res) {
    try {
        const todos = await todoService.getTodos();
        return res.status(200).json({message: 'Berhasil menampilkan data todo!', data: todos});
    } catch (error) {
        return res.status(500).json({message: 'Gagal menampilkan data todo!', error: error.message});
    }
}

async function getTodosByUserId(req, res) {
    try {
        const todos = await todoService.getTodosByUserId(req.params.userId);
        return res.status(200).json({message: 'Berhasil menampilkan data todo!', data: todos});
    } catch (error) {
        if (error.name === 'CastError') return res.status(400).json({message: 'Format ID tidak valid'});
        return res.status(500).json({message: 'Gagal menampilkan data todo!', error: error.message});
    }
}

async function updateTodo(req, res) {
    try {
        const updatedTodo = await todoService.updateTodo(req.params.id, req.body);
        if (!updatedTodo) return res.status(404).json({message: 'Todo tidak ditemukan'});
        return res.status(200).json({message: 'Berhasil mengupdate data todo!', data: updatedTodo});
    } catch (error) {
        if (error.name === 'CastError') return res.status(400).json({message: 'Format ID tidak valid'});
        return res.status(500).json({message: 'Gagal mengupdate data todo!', error: error.message});
    }
}

async function deleteTodo(req, res) {
    try {
        const deletedTodo = await todoService.deleteTodo(req.params.id);
        if (!deletedTodo) return res.status(404).json({message: 'Todo tidak ditemukan'});
        return res.status(200).json({message: 'Berhasil menghapus data todo!', data: deletedTodo});
    } catch (error) {
        if (error.name === 'CastError') return res.status(400).json({message: 'Format ID tidak valid'});
        return res.status(500).json({message: 'Gagal menghapus data todo!', error: error.message});
    }
}

module.exports = {createTodo, getTodos, getTodosByUserId, updateTodo, deleteTodo};