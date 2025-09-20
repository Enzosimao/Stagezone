// stagezone-backend/routes/userRoutes.js

const express = require('express');
const router = express.Router();
// --- CORREÇÃO AQUI ---
// O caminho foi corrigido para garantir que ele encontra o modelo corretamente
const User = require('../models/User.js'); 

// ROTA POST: /api/users (Para o Cadastro)
router.post('/users', async (req, res) => {
    try {
        const existingUser = await User.findOne({ email: req.body.email });
        if (existingUser) {
            return res.status(400).json({ message: "Este e-mail já está cadastrado." });
        }
        const newUser = new User(req.body);
        await newUser.save();
        res.status(201).json({ message: "Utilizador cadastrado com sucesso!", user: newUser });
    } catch (error) {
        res.status(500).json({ message: "Erro interno ao cadastrar utilizador.", error: error.message });
    }
});

// ROTA POST: /api/login (Para o Login)
router.post('/login', async (req, res) => {
    try {
        const { email, senha } = req.body;
        const user = await User.findOne({ email, senha });
        if (user) {
            res.status(200).json(user);
        } else {
            res.status(401).json({ message: "E-mail ou senha incorretos." });
        }
    } catch (error) {
        res.status(500).json({ message: "Erro interno no servidor.", error: error.message });
    }
});

// ROTA PUT: /api/users/:id (Para Editar o Perfil)
router.put('/users/:id', async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedUser) {
            return res.status(404).json({ message: "Utilizador não encontrado." });
        }
        res.status(200).json({ message: "Perfil atualizado com sucesso!", user: updatedUser });
    } catch (error) {
        res.status(500).json({ message: "Erro ao atualizar perfil.", error: error.message });
    }
});

module.exports = router;