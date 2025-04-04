require("dotenv").config();
const { Pool } = require("pg");
const format = require('pg-format');

// à supprimer une fois que la migration vers sequelize est terminée
const credentials = {
    user: process.env.DB_USERNAME,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
};

const pool = new Pool(credentials);

module.exports = {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    dialect: "postgres",

    query: (text, params) => pool.query(text, params),
    format,
};


