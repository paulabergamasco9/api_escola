const express = require('express'); 
const router = express.Router(); 
const turmasController = require('../controllers/turmasControllers'); 

router.get('/turmas', turmasController.getTurma); 

// Cria um novo usuário (espera nome, cpf, email, telefone no body)
router.post('/turmas', turmasController.createTurma); 

// Atualiza um usuário pelo ID (espera nome, cpf, email, telefone no body)
router.put('/turmas/:id', turmasController.updateTurma); 

// Remove um usuário pelo ID
router.delete('/turmas/:id', turmasController.deleteTurma); 

module.exports = router;