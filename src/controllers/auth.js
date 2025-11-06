const User = require('../models/User');
const bcrypt = require('bcryptjs'); 

//! ---------- Função auxiliar para enviar resposta com o token JWT ------------------
const sendTokenResponse = (user, statusCode, res) => {

    const token = user.getSignedJwtToken();
    const options = {
        expires: new Date( Date.now() + 60 * 60 * 1000 ), // 1 hora
        httpOnly: true
    };

    user.password = undefined; // Remover a senha da resposta

    res
        .status(statusCode)
        .cookie('token', token, options)
        .json({
            sucess: true,
            token: token,
            data: user
        });
};

//! ------------------  Rota de REGISTRO (POST /api/auth/register)  ---------------------
exports.register = async ( req, res ) => {
    try {
        const { email, password} = req.body;
        const user = await User.create({
            email,
            password
        });
        sendTokenResponse(user, 201, res);
    } catch (err) {
        console.error(err);
        if (err.code === 11000) {
            return res.status(400).json({ success: false, error: 'Email já está em uso' });
        }
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(val => val.message);
            return res.status(400).json({ success: false, error: messages });
        }
        res.status(500).json({ success: false, message: 'Erro do servidor' });
    }
};

//! ------------------  Rota de LOGIN (POST /api/auth/login)  ---------------------
exports.login = async ( req, res ) => {
    try{
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Por favor, forneça email e senha' });
        }
        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(401).json({ success: false, message: 'Credenciais inválidas' });
        }
        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Credenciais inválidas' });
        }
        sendTokenResponse(user, 200, res);
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Erro do servidor' });
    }

};