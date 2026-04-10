const express = require('express'); 
const router = express.Router(); 
const alunosController = require('../controllers/alunosControllers'); 

router.get('/alunos', alunosController.getAluno); 

// Cria um novo usuário (espera nome, cpf, email, telefone no body)
router.post('/alunos', alunosController.createAluno); 

// Atualiza um usuário pelo ID (espera nome, cpf, email, telefone no body)
router.put('/alunos/:id', alunosController.updateAluno); 

// Remove um usuário pelo ID
router.delete('/alunos/:id', alunosController.deleteAluno); 

module.exports = router;