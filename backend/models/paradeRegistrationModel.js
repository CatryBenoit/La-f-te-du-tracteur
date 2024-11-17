/*const {pool, format} = require('../config/database');

module.exports = {
    async insertRegistration(tractorBrand, tractorModel, tractorHorsepower, userId) {
        const query = format('INSERT INTO "parade_registration" (tractor_brand, tractor_model, tractor_horsepower, user_id) VALUES (%L, %L, %L, %L) RETURNING *');
        const values = [tractorBrand, tractorModel, tractorHorsepower, userId];
        const result = await pool.query(query, values);
        return result.rows[0];
    }
};
*/