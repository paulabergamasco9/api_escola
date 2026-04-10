// controllers/alunosControllers.js
const alunosModel = require('../models/alunosModels')
const turmasModel = require('../models/turmasModels')

// 1. READ (GET /clientes) - Buscar todos 
exports.getAluno = async (req, res) => { 
  try { 
    const aluno = await alunosModel.findAll(); 
    res.json(aluno);  
  } catch (err) { 
    console.error('Erro ao buscar alunos:', err); 
    res.status(500).json({ error: 'Erro interno ao buscar alunos' }); 
  } 
}; 
// 2. CREATE (POST /clientes) - Criar novo 
exports.createAluno = async (req, res) => { 
    const { id_turma, nome_completo, cpf, data_nascimento, email } = req.body;  
     
    // Validação: Todos os campos são obrigatórios para o cadastro
    if (!id_turma || !nome_completo || !cpf || !data_nascimento || !email) { 
        return res.status(400).json({ error: 'Todos os campos são obrigatórios.' }); 
    } 

    try { 
        const turma = await turmasModel.findById(id_turma);
        if (!turma) {
            return res.status(400).json({ error: 'Turma não encontrada.' });
        }
        
        const newAluno = await alunosModel.create(id_turma, nome_completo, cpf, data_nascimento, email); 
        res.status(201).json(newAluno);  
    } catch (err) { 
        console.error('Erro ao criar alunos:', err); 
        res.status(500).json({ error: 'Erro interno ao criar alunos' }); 
    } 
}; 

// 3. UPDATE (PUT /clientes/:id) - Atualizar existente 
exports.updateAluno = async (req, res) => { 
    const id = req.params.id; // Captura ID da URL 
    const {  id_aluno, id_turma, nome_completo, cpf, data_nascimento, email } = req.body; // Captura os novos dados
    
    // Validação mínima
    if (!id_turma || !nome_completo || !cpf || !data_nascimento || !email) { 
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' }); 
    } 

    try { 
        const turma = await turmasModel.findById(id_turma);
        if (!turma) {
            return res.status(400).json({ error: 'Turma não encontrada.' });
        }
        // Passamos o ID e os novos campos para o Model
        const updateAluno = await alunosModel.update(id, id_turma, nome_completo, cpf, data_nascimento, email); 
        
        if (!updateAluno) { 
            return res.status(404).json({ error: 'Aluno não encontrado.' }); 
        } 

        res.json(updateAluno);  
    } catch (err) { 
        console.error('Erro ao atualizar aluno:', err); 
        res.status(500).json({ error: 'Erro interno ao atualizar o aluno' }); 
    } 
}; 

// 4. DELETE (DELETE /clientes/:id) - Remover existente 
exports.deleteAluno = async (req, res) => {
    const { id } = req.params;

    try {
        const deleteAluno = await alunosModel.delete(id);
        
        if (!deleteAluno) {
            return res.status(404).json({ error: 'Alunos não encontrada para exclusão.' });
        }
        
        // Retornamos o usuário deletado ou apenas uma mensagem de sucesso
        res.json({ message: 'Aluno removida com sucesso', user: deleteAluno});
    } catch (err) {
        console.error('Erro ao deletar aluno:', err);
        res.status(500).json({ error: 'Erro interno ao deletar aluno' });
    }
};