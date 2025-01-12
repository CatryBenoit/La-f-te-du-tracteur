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
const getDataMapAdmin = async (req, res) => {
    try {
        const data = await mapDataService.getDataMapAdmin();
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

module.exports = {
    getDataMap,
    getDataMapAdmin,
    setActivitySurEmplacement
};