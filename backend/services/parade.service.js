const {pool, format} = require('../config/database');

async function insertParadeRegistration(tractorBrand, tractorModel, tractorHorsepower, userId) {
    const client = await pool.connect();
    try {
        const values = [tractorBrand, tractorModel, tractorHorsepower, userId];
        const query = format('INSERT INTO parade_registration (tractor_brand, tractor_model, tractor_horsepower, user_id) VALUES (%L)', values);
        await client.query(query);
    } catch (error) {
        console.log(error);
    } finally {
        client.release();
    }
}

module.exports = {
    insertParadeRegistration
};
