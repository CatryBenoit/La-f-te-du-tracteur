const { Emplacement, Event, EventType,User} = require('../models');
const { Op } = require('sequelize'); // ✅ Importation des opérateurs Sequelize

// Fonction pour récupérer les données de la carte pour un utilisateur standard
const getDataMap = async () => {
    try {
        const emplacements = await Emplacement.findAll({
            include: [{
                model: Event,
                as: 'event',
                attributes: ['id', 'title', 'description', 'provider_id', 'imageurl'],
                include: [{
                    model: EventType,
                    attributes: ['id', 'label', 'image_url']
                }]
            }]
        });

        // Transformer les données dans le format demandé
        const formattedData = emplacements.map(emplacement => {
            const event = emplacement.event;

            return {
                id: emplacement.id.toString(),
                coords: {
                    lat: parseFloat(emplacement.lat),
                    lng: parseFloat(emplacement.lon)
                },
                imageUrl: event?.imageurl || 'https://example.com/default-image.jpg',
                nomActivite: event?.title || 'Activité sans nom',
                description: event?.description || 'Description non disponible',
                imagePopup: event?.EventType?.image_url || 'https://example.com/default-popup.jpg',
                type_activite_id: event?.EventType?.id || null,
                provider: event?.provider_id || null,
                // Ajout des informations supplémentaires du type d'événement
                type_activite_label: event?.EventType?.label || 'Type inconnu'
            };
        });

        console.log("Données formatées (Admin) :", JSON.stringify(formattedData, null, 2));
        return formattedData;
    } catch (error) {
        console.error("❌ Erreur lors de la récupération des données Admin :", error);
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
