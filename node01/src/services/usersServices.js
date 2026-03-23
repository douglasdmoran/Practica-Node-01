import {pool} from '../db.js';

export const getAllUsers = async (req, res) => {
    try{
        const result = await pool.query('SELECT * FROM doc.usuarios');
        res.json(result.rows);
    }catch(err){
        res.status(500).json({error: err.message});
    }
}

export const getUserByEmail = async (req, res) => {
    const { email } = req.params;
    try{
        
        const result = await pool.query('SELECT * FROM doc.usuarios WHERE email = $1', [email]);
        res.json(result.rows);
    } catch (err){
        res.status(500).json({error: err.message });
    }
};

export const getBuscarNombre = async (nombre) => {
    const buscar = `%${nombre}%`;

    const result = await pool.query(
        "SELECT * FROM doc.usuarios WHERE nombre LIKE $1", [buscar]
    );

    return result.rows;
};

export const postCrearUsuario = async (nombre, documento, carnet, email, contrasenia) => {
    try {
        const query = `INSERT INTO doc.usuarios 
            (nombre, documento, carnet, email, contrasenia, bloqueado, ultimo_login, activo) 
            VALUES ($1, $2, $3, $4, $5, 'N', null, 'A') RETURNING *;`
            
        const result = await pool.query(query, [nombre, documento, carnet, email, contrasenia]); 
        return result.rows[0];
    } catch (err) {
        throw err;
    }
};


export const actualizarUsuario = async (usuario) => {
    const query = `UPDATE doc.usuarios
        SET nombre=$1,
            documento=$2,
            carnet=$3,
            email=$4,
            contrasenia=$5
        WHERE id_usuario=$6
        RETURNING *;`;

    const result = await pool.query(query, usuario);

    if (result.rowCount === 0) {
        return null;
    }

    return result.rows[0];
};

export const eliminarUsuario = async (id_usuario) => {
    const query = `DELETE FROM doc.usuarios
                   WHERE id_usuario = $1
                   RETURNING *;`;

    const result = await pool.query(query, [id_usuario]);

    if (result.rowCount === 0) {
        return null;
    }

    return result.rows[0];
};