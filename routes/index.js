const express = require('express'); 
const router = express.Router(); 
const alunosRoutes = require('./alunosRoutes'); 
const turmasRoutes = require('./turmasRoutes'); 
const cursosRoutes = require('./cursosRoutes'); 

router.use(alunosRoutes); 
router.use(turmasRoutes); 
router.use(cursosRoutes); 

module.exports = router;