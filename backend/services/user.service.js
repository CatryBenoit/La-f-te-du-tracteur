const {pool, format} = require('../config/database');

async function insertUser(name, firstName, password, mail, idUserType) {
    const client = await pool.connect();
    try {
        const values = [name, firstName, password, mail, idUserType];
        const query = format('INSERT INTO "user" (name, first_name, password, mail, id_user_type) VALUES (%L)', values);
        await client.query(query);
    } catch (error) {
        console.log(error);
    } finally {
        client.release();
    }
}

module.exports = {
    insertUser
};
