const { Emplacement, Event, EventType,User} = require('../models');
const { Op } = require('sequelize'); // ✅ Importation des opérateurs Sequelize

// Fonction pour récupérer les données de la carte pour un utilisateur standard
const getDataMap = async () => {
    try {
        const emplacements = await Emplacement.findAll({
            include: [{
                model: Event,
                as: 'event',
                required: true, // Garantit qu'on ne récupère que les emplacements avec événement
                attributes: ['id', 'title', 'description', 'provider_id', 'imageurl'],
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
            imageUrl: item.event.imageurl, // URL de l'image du type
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

        console.log(`✅ ${result.length} emplacements récupérés`);
        return result;
    } catch (error) {
        console.error("❌ Erreur lors de la récupération des emplacements:", error);
        throw error;
    }
};

// Fonction pour définir un événement sur un emplacement spécifique
const setActivitySurEmplacement = async (emplacementId, eventId) => {
    try {
        const emplacement = await Emplacement.findByPk(emplacementId);

        if (!emplacement) {
            throw new Error("❌ Emplacement non trouvé !");
        }

        // ✅ Mettre à jour l'événement en liant l'emplacement
        await Event.update(
            { id_emplacement: emplacementId },
            { where: { id: eventId } }
        );

        console.log("✅ Mise à jour réussie !");
        return emplacement;
    } catch (error) {
        console.error("❌ Erreur lors de la mise à jour de l'emplacement :", error);
    }
};


//event
const getDataMapAdminEvent = async () => {
    try {
        const events = await Event.findAll({
            attributes: ['id', 'title', 'description', 'provider_id', 'imageurl', 'event_type_id', 'id_emplacement'],
            include: [
                {
                    model: EventType,
                    attributes: ['id', 'label', 'image_url']
                },
                {
                    model: User,  // Ajout de l'inclusion du provider
                    as: 'User',  // Selon l'alias défini dans votre association
                    attributes: ['id', 'firstName', 'lastName', 'emailId']
                }
            ],
            order: [['id', 'ASC']]
        });

        const formattedEvents = events.map(event => ({
            id: event.id,
            title: event.title,
            description: event.description,
            imageUrl: event.imageurl,
            emplacement_id: event.id_emplacement,
            type: {
                id: event.EventType.id,
                label: event.EventType.label,
                image_url: event.EventType.image_url
            },
            provider: event.User ? {  // Ajout des infos du provider
                id: event.User.id,
                firstName: event.User.firstName,
                lastName: event.User.lastName,
                email: event.User.emailId
            } : null
        }));

        console.log(`✅ ${formattedEvents.length} événements récupérés avec leurs providers`);
        return formattedEvents;
    } catch (error) {
        console.error("❌ Erreur lors de la récupération des événements:", error);
        throw error;
    }
};


module.exports = {
    getDataMap,
    getDataMapAdminEmplacment,
    setActivitySurEmplacement,
    getDataMapAdminEvent
};
