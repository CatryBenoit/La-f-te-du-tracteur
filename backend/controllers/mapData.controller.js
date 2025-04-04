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
        const data = await mapDataService.getDataMapAdminEmplacment();
        res.status(200).json(data);
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Erreur serveur interne' });
    }
};

// Contrôleur pour définir l'activité sur un emplacement spécifique
const setActivitySurEmplacement = async (req, res) => {
    const { emplacementId, eventId } = req.body;

    // Validation renforcée
    if (typeof eventId === 'undefined' || eventId === null) {
        return res.status(400).json({
            message: "Paramètre manquant",
            details: "eventId est obligatoire",
            code: "MISSING_EVENT_ID"
        });
    }

    if (emplacementId && isNaN(parseInt(emplacementId))) {
        return res.status(400).json({
            message: "Paramètre invalide",
            details: "emplacementId doit être un nombre ou null",
            code: "INVALID_EMPLACEMENT_ID"
        });
    }

    try {
        const result = await mapDataService.setActivitySurEmplacement(
            emplacementId ? parseInt(emplacementId) : null,
            parseInt(eventId)
        );

        return res.status(200).json({
            success: true,
            data: result,
            message: emplacementId
                ? "Événement déplacé avec succès"
                : "Événement retiré avec succès"
        });

    } catch (error) {
        console.error("Erreur détaillée:", error);

        const statusCode = error.message.includes("non trouvé") ? 404 : 500;

        return res.status(statusCode).json({
            message: error.message || "Erreur lors de la mise à jour",
            code: statusCode === 404 ? "NOT_FOUND" : "INTERNAL_ERROR",
            request: {
                emplacementId,
                eventId
            }
        });
    }
};

// Contrôleur pour retirer un événement de son emplacement
const removeEventFromEmplacement = async (req, res) => {
    const { eventId } = req.params;
    try {
        const result = await mapDataService.removeEventFromEmplacement(eventId);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({
            message: 'Erreur serveur interne',
            error: error.message
        });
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

// Nouveaux contrôleurs pour les emplacements vides et avec événements
const getEmplacementsVides = async (req, res) => {
    try {
        const emplacements = await mapDataService.getDataMapAdminEmplacementVide();
        res.status(200).json(emplacements);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getEmplacementsAvecEvents = async (req, res) => {
    try {
        const emplacements = await mapDataService.getDataMapAdminEmplacementAvecEvent();
        res.status(200).json(emplacements);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getEventsSansEmplacement = async (req, res) => {
    try {
        const events = await mapDataService.getDataMapAdminEvantSansEmplacment();
        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getDataMap,
    getDataMapAdminEmplacment,
    setActivitySurEmplacement,
    removeEventFromEmplacement,
    getDataMapAdminEvent,
    getEmplacementsVides,
    getEmplacementsAvecEvents,
    getEventsSansEmplacement
};