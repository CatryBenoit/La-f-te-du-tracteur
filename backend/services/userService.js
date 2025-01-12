const db = require('../config/database');

exports.addUser = async (userData) => {
    const { name, login, password, email, typeId } = userData;
    const query = 'INSERT INTO user_account (name, login, password, email, type_id) VALUES ($1, $2, $3, $4, $5) RETURNING *';
    const values = [name, login, password, email, typeId];
    const result = await db.query(query, values);
    return result.rows[0];
};

exports.updateUser = async (userId, userData) => {
    const { name, login, password, email, typeId } = userData;
    const query = `
        UPDATE user_account
        SET name = $1, login = $2, password = $3, email = $4, type_id = $5
        WHERE id = $6 RETURNING *`;
    const values = [name, login, password, email, typeId, userId];
    const result = await db.query(query, values);
    return result.rows[0];
};

exports.deleteUser = async (userId) => {
    const query = 'DELETE FROM user_account WHERE id = $1';
    await db.query(query, [userId]);
    return true;
};

exports.getUserById = async (id) => {
    const query = 'SELECT * FROM user_account WHERE id = $1';
    const result = await db.query(query, [id]);
    return result.rows[0];
};