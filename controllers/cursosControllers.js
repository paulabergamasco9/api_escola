// controllers/cursosControllers.js
const cursosModel = require('../models/cursosModels'); 

// 1. READ (GET /clientes) - Buscar todos 
exports.getCurso = async (req, res) => { 
  try { 
    const curso = await cursosModel.findAll(); 
    res.json(curso);  
  } catch (err) { 
    console.error('Erro ao buscar cursos:', err); 
    res.status(500).json({ error: 'Erro interno ao buscar cursos' }); 
  } 
}; 
// 2. CREATE (POST /clientes) - Criar novo 
exports.createCurso = async (req, res) => { 
    const { nome_curso } = req.body;  
     
    // Validação: Todos os campos são obrigatórios para o cadastro
    if (!nome_curso) { 
        return res.status(400).json({ error: 'Todos os campos são obrigatórios.' }); 
    } 

    try { 
        const newCurso = await cursosModel.create(nome_curso); 
        res.status(201).json(newCurso);  
    } catch (err) { 
        console.error('Erro ao criar cursos:', err); 
        res.status(500).json({ error: 'Erro interno ao criar cursos' }); 
    } 
}; 

// 3. UPDATE (PUT /clientes/:id) - Atualizar existente 
exports.updateCurso = async (req, res) => { 
    const id = req.params.id; // Captura ID da URL 
    const { nome_curso } = req.body; // Captura os novos dados
     
    // Validação mínima
    if (!nome_curso) { 
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' }); 
    } 

    try { 
        // Passamos o ID e os novos campos para o Model
        const updateCurso = await cursosModel.update(id, nome_curso); 
         
        if (!updateCurso) { 
            return res.status(404).json({ error: 'Curso não encontrado.' }); 
        } 

        res.json(updateCurso);  
    } catch (err) { 
        console.error('Erro ao atualizar curso:', err); 
        res.status(500).json({ error: 'Erro interno ao atualizar o curso' }); 
    } 
}; 

// 4. DELETE (DELETE /clientes/:id) - Remover existente 
exports.deleteCurso = async (req, res) => {
    const { id } = req.params;

    try {
        const deleteCurso = await cursosModel.delete(id);
        
        if (!deleteCurso) {
            return res.status(404).json({ error: 'Curso não encontrado para exclusão.' });
        }
        
        // Retornamos o usuário deletado ou apenas uma mensagem de sucesso
        res.json({ message: 'Curso removido com sucesso', user: deleteCurso });
    } catch (err) {
        console.error('Erro ao deletar curso:', err);
        res.status(500).json({ error: 'Erro interno ao deletar curso' });
    }
};