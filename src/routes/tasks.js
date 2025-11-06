
const express = require('express');

const router = express.Router();

const tasksController = require('../controllers/taskController');

const { authMiddleware: protect } = require('../middlewares/auth');


//! ---------- Rota CREATE, para criar uma nova tarefa, usando POST ( /api/tasks ) -----------------
router.post('/', protect ,tasksController.createTask);

//! ------------------ Rota READ ALL, para obter todas as tarefas, usando GET ( /api/tasks ) --------------------
router.get('/', protect, tasksController.listTasks);

//! --------------- Rota READ, para obter uma tarefa em específico, usando GET ( /api/tasks/:id ) ----------------------
router.get('/:id', protect, tasksController.readById);

//! ---------- Rota UPDATE, para atualizar uma tarefa em específico, usando PATCH ( /api/tasks/:id ) -------------------
router.patch('/:id', protect, tasksController.upToDate);

//! ---------- Rota DELETE, para deletar uma tarefa em específico, usando DELETE ( /api/tasks/:id ) --------------------
router.delete('/:id', protect, tasksController.delete);

module.exports = router;