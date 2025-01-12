require("dotenv").config();
const { Pool } = require("pg");
const format = require('pg-format');

const credentials = {
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
};

const pool = new Pool(credentials);

// Vous exportez pool pour l'utiliser ailleurs
module.exports = {
    query: (text, params) => pool.query(text, params), // Ajout de cette fonction pour faciliter l'utilisation
    format
};
