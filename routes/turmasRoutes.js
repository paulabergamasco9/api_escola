const express = require('express'); 
const router = express.Router(); 
const turmasController = require('../controllers/turmasControllers'); 

router.get('/', turmasController.getTurmas); 

// Cria um novo usuário (espera nome, cpf, email, telefone no body)
router.post('/', turmasController.createTurmas); 

// Atualiza um usuário pelo ID (espera nome, cpf, email, telefone no body)
router.put('/:id', turmasController.updateTurmas); 

// Remove um usuário pelo ID
router.delete('/:id', turmasController.deleteTurmas); 

module.exports = router;