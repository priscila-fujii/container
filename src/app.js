const express = require('express');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');
const app = express();
const tasksRouter = require('./routes/tasks');
const authRouter = require('./routes/auth');

app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
    // A rota principal agora verifica o estado da conexão antes de responder
    const dbStatus = mongoose.connection.readyState === 1 ? 'conectado' : 'desconectado';

    res.json({ 
        status: "Servidor Rodando",
        data_base: dbStatus,
        mensagem: "Bem-vindo à sua API de Back-end Cloud Data Driven!"
    });
});
// C. Conexão de Rotas
app.use('/api/tasks', tasksRouter);
app.use('/api/auth', authRouter);
module.exports = app;