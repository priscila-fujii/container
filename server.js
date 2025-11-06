const app = require('./src/app');
const connectDB = require('./src/config/db');
require('dotenv').config({ path: './.env' }); 
const PORT = process.env.PORT || 3000; //<- porta do container,  docker run -d -p 8080<acesso pelo localhost>: 3000<porta de comunicação do container

//! ----------------------------------------------------
//! A. Conexão com o Banco de Dados
//! ----------------------------------------------------
connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Servidor Node.js rodando em http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Erro ao conectar ao banco de dados:', err);
});
