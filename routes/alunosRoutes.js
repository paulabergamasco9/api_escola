const express = require('express'); 
const router = express.Router(); 
const alunosControllersoController = require('../controllers/alunosControllers'); 

router.get('/', alunosController.getAlunos); 

// Cria um novo usuário (espera nome, cpf, email, telefone no body)
router.post('/', alunosController.createAlunoos); 

// Atualiza um usuário pelo ID (espera nome, cpf, email, telefone no body)
router.put('/:id', alunosController.updateAlunos); 

// Remove um usuário pelo ID
router.delete('/:id', alunosController.deleteAlunos); 

module.exports = router;