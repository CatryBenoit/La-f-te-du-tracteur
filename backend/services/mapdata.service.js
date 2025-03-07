const db = require("../config/db.config");

// Fonction pour récupérer les données de la carte pour un utilisateur standard
const getDataMap = async () => {
    const result = await db.query('SELECT e.id AS emplacement_id, e.id_activite, ev.title AS activite_title,ev.description AS activite_description, ev.provider_id FROM emplacement e  JOIN event ev ON e.id_activite = ev.id WHERE e.id_activite IS NOT NULL');
    console.log(result.rows)
    return result.rows;
};


// Fonction pour récupérer les données de la carte pour un administrateur
const getDataMapAdmin = async () => {
    const query = 'SELECT * FROM emplacement';
    const result = await db.query(query);
    return result.rows;
};

// Fonction pour définir l'activité sur un emplacement spécifique
const setActivitySurEmplacement = async (emplacementId, activite) => {
    const values = [activite, emplacementId];
    const result = await db.query('UPDATE emplacement SET id_activite = $1 WHERE id = $2 RETURNING *' , values);
    return result.rows[0];
};

module.exports = {
    getDataMap,
    getDataMapAdmin,
    setActivitySurEmplacement
};