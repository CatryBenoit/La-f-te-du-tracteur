const { Emplacement, Event, EventType,User} = require('../models');
const { Op } = require('sequelize'); // ✅ Importation des opérateurs Sequelize
const sequelize = require('../config/db.config');

// Fonction pour récupérer les données de la carte pour un utilisateur standard
const getDataMap = async () => {
    try {
        const emplacements = await Emplacement.findAll({
            include: [{
                model: Event,
                as: 'event',
                required: true, // Garantit qu'on ne récupère que les emplacements avec événement
                attributes: ['id', 'title', 'description', 'provider_id', 'image_path'],
                include: [{
                    model: EventType,
                    attributes: ['id', 'label', 'image_url']
                }]
            }]
        });

        // Transformation des données dans le format exact demandé
        const formattedData = emplacements.map(item => ({
            id: item.id, // ID de l'emplacement
            coords: [item.lat, item.lon], // Tableau [lat, lng]
            imageUrl: item.event.image_path, // URL de l'image du type
            nomActivite: item.event.title, // Nom de l'event
            description: item.event.description, // Description de l'event
            imagePopup: item.event.EventType.image_url, // Image de l'event
            type_activite_id: item.event.EventType.id, // ID du type
            provider: item.event.provider_id, // ID du provider
            type_activite_label: item.event.EventType.label // Nom du type d'activité
        }));

        console.log(`✅ ${formattedData.length} emplacements avec événements trouvés`);
        return formattedData;
    } catch (error) {
        console.error("❌ Erreur lors de la récupération des emplacements avec événements:", error);
        throw error;
    }
};

// Fonction pour récupérer toutes les données pour un administrateur
const getDataMapAdminEmplacment = async () => {
    try {
        const emplacements = await Emplacement.findAll({
            attributes: ['id', 'lat', 'lon'], // Sélection explicite des champs
            order: [['id', 'ASC']] // Tri par ID
        });

        // Formatage des résultats
        const result = emplacements.map(emp => ({
            id: emp.id,
            coords: {
                lat: parseFloat(emp.lat),
                lng: parseFloat(emp.lon)
            }
        }));

        console.log(` ${result.length} emplacements récupérés`);
        return result;
    } catch (error) {
        console.error(" Erreur lors de la récupération des emplacements:", error);
        throw error;
    }
};

// Fonction pour définir un événement sur un emplacement spécifique



//event
const getDataMapAdminEmplacementVide = async () => {
    try {
        const emplacements = await Emplacement.findAll({
            attributes: ['id', 'lat', 'lon'],
            include: [{
                model: Event,
                as: 'event',
                required: false
            }],
            where: {
                '$event.id$': null
            }
        });

        return emplacements.map(emp => ({
            id: emp.id,
            coords: [emp.lat, emp.lon]
        }));
    } catch (error) {
        console.error("❌ Erreur lors de la récupération des emplacements vides:", error);
        throw error;
    }
};

// Fonction pour récupérer les emplacements avec événement
const getDataMapAdminEmplacementAvecEvent = async () => {
    try {
        const emplacements = await Emplacement.findAll({
            attributes: ['id', 'lat', 'lon'],
            include: [{
                model: Event,
                as: 'event',
                required: true,
                attributes: ['id', 'title', 'description', 'provider_id', 'image_path'],
                include: [{
                    model: EventType,
                    attributes: ['id', 'label', 'image_url']
                }]
            }]
        });

        return emplacements.map(emp => ({
            id: emp.id,
            coords: [emp.lat, emp.lon],
            activite_id: emp.event.id,
            imageUrl: emp.event.image_path,
            nomActivite: emp.event.title,
            type_activite_id: emp.event.EventType.id,
            description: emp.event.description,
            provider: emp.event.provider_id,
            type_activite_label: emp.event.EventType.label
        }));
    } catch (error) {
        console.error("❌ Erreur lors de la récupération des emplacements avec événements:", error);
        throw error;
    }
};


// Fonction pour définir un événement sur un emplacement spécifique
const setActivitySurEmplacement = async (emplacementId, eventId) => {
    try {
        const event = await Event.findByPk(eventId);

        if (!event) {
            throw new Error("❌ Événement non trouvé !");
        }

        if (!emplacementId) {
            throw new Error("❌ Emplacement non spécifié !");
        }

        await event.update({ id_emplacement: emplacementId });

        console.log("✅ Événement ajouté à l'emplacement avec succès !");
        return { success: true };
    } catch (error) {
        console.error("❌ Erreur lors de l'ajout de l'événement à l'emplacement :", error);
        throw error;
    }
};

const removeEventFromEmplacement = async (eventId) => {
    try {
        const event = await Event.findByPk(eventId);

        if (!event) {
            throw new Error("❌ Événement non trouvé !");
        }

        await event.update({ id_emplacement: null });

        console.log("✅ Événement retiré de l'emplacement avec succès !");
        return { success: true };
    } catch (error) {
        console.error("❌ Erreur lors du retrait de l'événement de l'emplacement :", error);
        throw error;
    }
};
const getDataMapAdminEvantSansEmplacment = async () => {
    try {
        const events = await Event.findAll({
            where: {
                id_emplacement: null // Cherche les événements sans emplacement
            },
            attributes: ['id', 'title'] // On sélectionne uniquement l'id et le titre de l'événement
        });

        // Formatage des résultats
        return events.map(event => ({
            id: event.id, // ID de l'événement
            titre: event.title // Titre de l'événement
        }));
    } catch (error) {
        console.error("❌ Erreur lors de la récupération des événements sans emplacement:", error);
        throw error;
    }
};

module.exports = {
    getDataMap,
    getDataMapAdminEmplacment,
    setActivitySurEmplacement,
    getDataMapAdminEvent: getDataMapAdminEmplacementVide,
    getDataMapAdminEmplacementAvecEvent,
    getDataMapAdminEvantSansEmplacment,
    removeEventFromEmplacement
};
