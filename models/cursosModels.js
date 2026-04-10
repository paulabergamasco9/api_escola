// models/cursosModels.js 
const pool = require('../config/db'); 

// 1. GET (Listar todos)
exports.findAll = async () => { 
    const text = 'SELECT id_curso, nome_curso FROM cursos ORDER BY id_curso'; 
    const result = await pool.query(text); 
    return result.rows;  
};

exports.findById = async (id) => {
    const text = 'SELECT id_curso, nome_curso FROM cursos WHERE id_curso = $1';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0];
};

// 2. POST (Criar novo)
exports.create = async (nome_curso) => { 
    const text = `
        INSERT INTO cursos(nome_curso) 
        VALUES($1) 
        RETURNING *`; 
    const values = [nome_curso];  
    const result = await pool.query(text, values); 
    return result.rows[0]; 
};

// 3. PUT (Atualizar existente)
exports.update = async (id, nome_curso) => {
    const text = `
        UPDATE cursos
        SET nome_curso = $1
        WHERE id_curso = $2
        RETURNING *`;
    const values = [nome_curso, id];
    const result = await pool.query(text, values);
    return result.rows[0]; // Retorna o registro atualizado ou undefined se não achar o ID
};

// 4. DELETE (Remover registro)
exports.delete = async (id) => {
    const text = 'DELETE FROM cursos WHERE id_curso = $1 RETURNING *';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0]; // Retorna o registro que foi deletado para confirmação
};