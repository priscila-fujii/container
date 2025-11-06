const mongoose = require('mongoose');
const { ref } = require('process');

//! --------------- Definição do Schema da Tarefa ----------------------
const TaskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Por favor, forneça um título para a tarefa'],
        trim: true,
        maxlength: [70, 'O título da tarefa não pode exceder 70 caracteres'],
    },
    description: {
        type: String,
        required: false,
        maxlength: [200, 'A descrição da tarefa não pode exceder 200 caracteres'],
    },
    completed: {
        type: Boolean,
        default: false,
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    }
});

// ! ------------------ Exportação deste arquivo para ser lido pelo server.js -------------------

module.exports = mongoose.models.Task || mongoose.model('Task', TaskSchema);