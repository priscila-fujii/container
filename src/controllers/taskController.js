const Task = require('../models/Task'); // Importa o Model Mongoose

// exports.createTask É DEFINIDA AQUI!
exports.createTask = async (req, res) => {
    // ... Lógica de DB (Task.create)
    try {
        /*
        const { title, description, completed } = req.body; 
        const taskData = {
            title,
            description,
            completed,
            user: req.user.id
        };*/
        const newTask = new Task.create({
            ...req.body,
            user: req.user._id
        }); 
        await newTask.save();
        
        res.status(201).json({ message: 'Tarefa criada com sucesso!', task: newTask });
    } catch (error) {
        console.error('Erro ao criar tarefa:', error);
        res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};

// exports.listTasks É DEFINIDA AQUI!
exports.listTasks = async (req, res) => {
    // ... Lógica de DB (Task.find)
    try {
        const tasks = await Task.find({user: req.user._id}); // Busca todas as tarefas no DB
        res.status(200).json(tasks);
    } catch (error) {
        console.error('Erro ao listar tarefas:', error);
        res.status(500).json({ message: 'Erro interno do servidor.' });
    }
};


//! --------------- Rota READ, para obter uma tarefa em específico, usando GET ( /api/tasks/:id ) ----------------------
exports.readById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ success: false, message: 'Tarefa não encontrada' });
        }
        res.status(200).json({ success: true, data: task });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Erro interno do servidor' });
    }
};

//! ---------- Rota UPDATE, para atualizar uma tarefa em específico, usando PATCH ( /api/tasks/:id ) -------------------
exports.upToDate = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate( req.params.id, req.body, { new: true, runValidators: true });
        if (!task) {
            return res.status(404).json({ success: false, message: `Nenhuma tarefa com ID: ${req.params.id} não encontrada` });
        }
        res.status(200).json({ success: true, data: task });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Erro interno do servidor' });
    }
};

//! ---------- Rota DELETE, para deletar uma tarefa em específico, usando DELETE ( /api/tasks/:id ) --------------------
exports.delete = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete({_id: req.params.id});
        if (!task) {
            return res.status(404).json({ success: false, message: `Nenhuma tarefa com ID: ${req.params.id} não encontrada` });
        }
        req.status(200).json({ success: true, message: 'Tarefa deletada com sucesso' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Erro interno do servidor' });
    }
};
