const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Jwt = require('jsonwebtoken');

//! --------------- Definição do Schema do Usuário ----------------------
const UserSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, 'Por favor, forneça um email'],
        unique: true,
        match: [/\S+@\S+\.\S+/, 'O email deve ser válido'],
    },
    password: {
        type: String,
        required: [true, 'Por favor, forneça uma senha'],
        minlength: [6, 'A senha deve ter pelo menos 6 caracteres'],
        select: false,
    },
    createdAt:{
        type: Date,
        default: Date.now
    }
});

//! ----------- Middleware Mongoose para Criptografar (Hash) a Senha antes de Salvar -----------
UserSchema.pre('save', async function(next) {
    if (!this.isModified('password')) {
        return next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

//! ----------- Método para comparar a senha fornecida com a senha armazenada (hash) -----------
UserSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

//! ----------- Método para gerar um token JWT para o usuário autenticado (realizar Login) -----------
UserSchema.methods.getSignedJwtToken = function() {
    return Jwt.sign(
        { id: this._id },
        process.env.JWT_SECRET ||
        'local_segredo_defalt',
        {expiresIn: process.env.JWT_EXPIRE || '1h'}
    );
}

//! ---------------------- Exporta o Modelo de Usuário -------------------------------
module.exports = mongoose.models.User || mongoose.model('User', UserSchema);