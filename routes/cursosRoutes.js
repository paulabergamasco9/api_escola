const express = require('express'); 
const router = express.Router(); 
const cursosControllerController = require('../controllers/cursosControllers'); 

router.get('/', cursosController.getCursos); 

// Cria um novo usuário (espera nome, cpf, email, telefone no body)
router.post('/', cursosController.createCursos); 

// Atualiza um usuário pelo ID (espera nome, cpf, email, telefone no body)
router.put('/:id', cursosController.updateCursos); 

// Remove um usuário pelo ID
router.delete('/:id', cursosController.deleteProduto); 

module.exports = router;