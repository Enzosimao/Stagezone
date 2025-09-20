// stagezone-backend/models/User.js

import { Schema, model } from 'mongoose';

const userSchema = new Schema({
    nome: { type: String, required: true },
    senha: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    cpf: { type: String, required: true },
    telefone: { type: String, required: true },
    placa: { type: String, required: true },
    marca: { type: String, required: true },
    modelo: { type: String, required: true }
});

export default model('User', userSchema);