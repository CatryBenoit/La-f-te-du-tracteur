const { Client } = require('pg');
const {pool} = require("../config/database");
require('dotenv').config();



// Fonction pour récupérer les données de la carte pour un utilisateur standard
const getDataMap = async () => {
    const client = await pool.connect();
    console.log("ici2");
    const result = await client.query('SELECT e.id AS emplacement_id, e.id_activite, ev.title AS activite_title,ev.description AS activite_description, ev.provider_id FROM emplacement e  JOIN event ev ON e.id_activite = ev.id WHERE e.id_activite IS NOT NULL');
    console.log(result.rows)
    return result.rows;
};


// Fonction pour récupérer les données de la carte pour un administrateur
const getDataMapAdmin = async () => {
    const client = await pool.connect();
    const query = 'SELECT * FROM emplacement';
    const result = await client.query(query);
    return result.rows;
};

// Fonction pour définir l'activité sur un emplacement spécifique
const setActivitySurEmplacement = async (emplacementId, activite) => {
    const client = await pool.connect();
    const values = [activite, emplacementId];
    const result = await client.query('UPDATE emplacement SET id_activite = $1 WHERE id = $2 RETURNING' , values);
    return result.rows[0];
};

module.exports = {
    getDataMap,
    getDataMapAdmin,
    setActivitySurEmplacement
};