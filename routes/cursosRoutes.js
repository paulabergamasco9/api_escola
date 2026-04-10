const express = require('express'); 
const router = express.Router(); 
const cursosController = require('../controllers/cursosControllers'); 

router.get('/cursos', cursosController.getCurso); 

// Cria um novo usuário (espera nome, cpf, email, telefone no body)
router.post('/cursos', cursosController.createCurso); 

// Atualiza um usuário pelo ID (espera nome, cpf, email, telefone no body)
router.put('/cursos/:id', cursosController.updateCurso); 

// Remove um usuário pelo ID
router.delete('/cursos/:id', cursosController.deleteCurso); 

module.exports = router;