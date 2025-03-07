const db = require('../config/db.config');
const User = db.user;

exports.addUser = async (data) => {
    return await User.create({
        firstName: data.firstName,
        lastName: data.lastName,
        emailId: data.emailId,
        password: data.password,
        userTypeId: data.userTypeId
    });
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