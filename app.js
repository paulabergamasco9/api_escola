require('dotenv').config();
const express = require('express'); 
const app = express(); 
const userRoutes = require('./routes/index')

app.use(express.json()); 


app.use('/escola', userRoutes);  

app.listen(3000, () => { 
    console.log('Servidor rodando em http://localhost:3000');
})