const jwttoken = require('jsonwebtoken');
const User = require('../models/User');

//! ------------ Middleware de autenticação ------------
exports.authMiddleware = async (req, res, next) => {
    let token;
    
    if ( req.headers.authorization && req.headers.authorization.startsWith('Bearer') ) {
        token = req.headers.authorization.split(' ')[1];

    } else if ( req.cookies.token ) {
        token = req.cookies.token;
    }
    if ( !token ) {
        return res.status(401).json({ sucess: false, message: 'Não autorizado, token ausente'});
    }
    try {
        const decoded = jwttoken.verify(token, process.env.JWT_SECRET || 'local_segredo_defalt');
        req.user = await User.findById(decoded.id).select('-password');
        next();
    } catch (error) {
        console.error('Erro na autenticação do token:', error);
        return res.status(401).json({ sucess: false, message: 'Não autorizado, token inválido'});
    }
};