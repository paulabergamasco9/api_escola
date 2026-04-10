// controllers/turmasControllers.js
const turmasModel = require('../models/turmasModels'); 
const cursosModel = require('../models/cursosModels'); 

// 1. READ (GET /clientes) - Buscar todos 
exports.getTurma = async (req, res) => { 
  try { 
    const turma = await turmasModel.findAll(); 
    res.json(turma);  
  } catch (err) { 
    console.error('Erro ao buscar turmas:', err); 
    res.status(500).json({ error: 'Erro interno ao buscar turmas' }); 
  } 
}; 
// 2. CREATE (POST /clientes) - Criar novo 
exports.createTurma = async (req, res) => { 
    const { id_curso, ano_letivo, periodo } = req.body;  
     
    // Validação: Todos os campos são obrigatórios para o cadastro
    if (!id_curso || !ano_letivo || !periodo) { 
        return res.status(400).json({ error: 'Todos os campos são obrigatórios.' }); 
    } 

    try { 
        const curso = await cursosModel.findById(id_curso);
        if (!curso) {
            return res.status(400).json({ error: 'Curso não encontrado.' });
        }

        // Passamos os 3 campos para o Model
        const newTurma = await turmasModel.create(id_curso, ano_letivo, periodo); 
        res.status(201).json(newTurma);  
    } catch (err) { 
        console.error('Erro ao criar turmas:', err); 
        res.status(500).json({ error: 'Erro interno ao criar turmas' }); 
    } 
}; 

// 3. UPDATE (PUT /clientes/:id) - Atualizar existente 
exports.updateTurma = async (req, res) => { 
    const id = req.params.id; // Captura ID da URL 
    const { id_curso, ano_letivo, periodo } = req.body; // Captura os novos dados
     
    // Validação mínima
    if (!id_curso || !ano_letivo || !periodo) { 
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' }); 
    } 

    try { 
        // Passamos o ID e os novos campos para o Model
        const updateTurma = await turmasModel.update(id, id_curso, ano_letivo, periodo); 
         
        if (!updateTurma) { 
            return res.status(404).json({ error: 'Turma não encontrada.' }); 
        } 

        res.json(updateTurma);  
    } catch (err) { 
        console.error('Erro ao atualizar turma:', err); 
        res.status(500).json({ error: 'Erro interno ao atualizar a turma' }); 
    } 
}; 

// 4. DELETE (DELETE /clientes/:id) - Remover existente 
exports.deleteTurma = async (req, res) => {
    const { id } = req.params;

    try {
        const deleteTurma = await turmasModel.delete(id);
        
        if (!deleteTurma) {
            return res.status(404).json({ error: 'Turma não encontrada para exclusão.' });
        }
        
        // Retornamos o usuário deletado ou apenas uma mensagem de sucesso
        res.json({ message: 'Turma removida com sucesso', user: deleteTurma });
    } catch (err) {
        console.error('Erro ao deletar turma:', err);
        res.status(500).json({ error: 'Erro interno ao deletar turma' });
    }
};