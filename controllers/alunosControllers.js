// controllers/alunosControllers.js
const alunosModel = require('../models/alunosModels')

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
    // Extraímos os 4 campos do corpo da requisição
    const { id_aluno, id_turma, nome_completo, cpf } = req.body;  
     
    // Validação: Todos os campos são obrigatórios para o cadastro
    if (! id_aluno || !id_turma || !nome_completo || !cpf  || !data_nascimento || !email ) { 
        return res.status(400).json({ error: 'Todos os campos são obrigatórios.' }); 
    } 

    try { 
        // Passamos os 4 campos para o Model
        const newAluno = await AlunosModel.create( id_aluno, id_turma, nome_completo, cpf, data_nascimento, email); 
        res.status(201).json(newAlunos);  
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
    if (! id_aluno || !id_turma || !nome_completo || !cpf || !data_nascimento || !email) { 
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' }); 
    } 

    try { 
        // Passamos o ID e os novos campos para o Model
        const updateAluno = await alunossModel.update(id,  id_aluno, id_turma, nome_completo, cpf, data_nascimento, email); 
         
        if (!updateAluno) { 
            return res.status(404).json({ error: 'Alunos não encontrada.' }); 
        } 

        res.json(updateAluno);  
    } catch (err) { 
        console.error('Erro ao atualizar aluno:', err); 
        res.status(500).json({ error: 'Erro interno ao atualizar a aluno' }); 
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