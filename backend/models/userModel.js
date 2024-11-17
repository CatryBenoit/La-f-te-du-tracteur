/*const {pool, format} = require('../config/database');

module.exports = {
    async insertUser(name, firstName, password, mail, idUserType) {
        const query = format('INSERT INTO "user" (name, first_name, password, mail, id_user_type) VALUES ($1, $2, $3, $4) RETURNING *');
        const values = [name, firstName, password, mail, idUserType];
        const result = await pool.query(query, values);
        return result.rows[0];
    }
};
*/