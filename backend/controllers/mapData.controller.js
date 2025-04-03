const mapDataService = require('../services/mapdata.service');

// Contrôleur pour récupérer les données de la carte pour un utilisateur standard
const getDataMap = async (req, res) => {
    try {
        const data = await mapDataService.getDataMap();
        res.status(200).json(data);
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Erreur serveur interne' });
    }
};

// Contrôleur pour récupérer les données de la carte pour un administrateur
const getDataMapAdminEmplacment = async (req, res) => {
    try {
        console.log("ici")
        const data = await mapDataService.getDataMapAdminEmplacment();
        res.status(200).json(data);
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Erreur serveur interne' });
    }
};

// Contrôleur pour définir l'activité sur un emplacement spécifique
const setActivitySurEmplacement = async (req, res) => {
    const { emplacementId, activite } = req.body;
    try {
        const updatedEmplacement = await mapDataService.setActivitySurEmplacement(emplacementId, activite);
        res.status(200).json(updatedEmplacement);
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur interne' });
    }
};


const getDataMapAdminEvent = async (req, res) => {
    try {
        const events = await mapDataService.getDataMapAdminEvent();
        res.status(200).json(events);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la récupération des événements',
            error: error.message
        });
    }
};

module.exports = {
    getDataMap,
    getDataMapAdminEmplacment,
    setActivitySurEmplacement,
    getDataMapAdminEvent
};