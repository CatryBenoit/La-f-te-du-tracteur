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

// Fonction pour récupérer les événements sans emplacement
const getDataMapAdminEvantSansEmplacment = async () => {
    try {
        const events = await Event.findAll({
            where: {
                id_emplacement: null
            },
            include: [{
                model: EventType,
                attributes: ['id', 'label', 'image_url']
            }]
        });

        return events.map(event => ({
            id: event.id,
            nomActivite: event.title,
            description: event.description,
            imageUrl: event.image_path,
            type_activite_id: event.EventType.id,
            provider: event.provider_id,
            type_activite_label: event.EventType.label
        }));
    } catch (error) {
        console.error("❌ Erreur lors de la récupération des événements sans emplacement:", error);
        throw error;
    }
};

// Fonction pour définir un événement sur un emplacement spécifique
const setActivitySurEmplacement = async (emplacementId, eventId) => {
    // Validation des paramètres
    if (eventId === undefined || eventId === null) {
        throw new Error("L'ID d'événement est requis");
    }

    const transaction = await sequelize.transaction();
    try {
        // 1. Vérifier l'existence de l'événement
        const event = await Event.findByPk(eventId, {
            include: [{
                model: Emplacement,
                as: 'emplacement'
            }],
            transaction
        });

        if (!event) {
            throw new Error(`Événement avec ID ${eventId} non trouvé`);
        }

        // 2. Cas particulier : retrait de l'emplacement (emplacementId = null)
        if (emplacementId === null) {
            await event.update({ id_emplacement: null }, { transaction });
            await transaction.commit();
            return {
                success: true,
                message: `Événement ${eventId} retiré de son emplacement avec succès`,
                previousEmplacement: event.id_emplacement
            };
        }

        // 3. Vérifier l'existence du nouvel emplacement
        const newEmplacement = await Emplacement.findByPk(emplacementId, { transaction });
        if (!newEmplacement) {
            throw new Error(`Emplacement avec ID ${emplacementId} non trouvé`);
        }

        // 4. Retirer l'événement de son emplacement actuel s'il en a un
        if (event.id_emplacement) {
            await event.update({ id_emplacement: null }, { transaction });
        }

        // 5. Libérer l'emplacement cible s'il est occupé par un autre événement
        const currentEventOnEmplacement = await Event.findOne({
            where: {
                id_emplacement: emplacementId,
                id: { [Op.ne]: eventId } // Ne pas sélectionner l'événement actuel
            },
            transaction
        });

        if (currentEventOnEmplacement) {
            await currentEventOnEmplacement.update({ id_emplacement: null }, { transaction });
        }

        // 6. Assigner le nouvel emplacement
        await event.update({ id_emplacement: emplacementId }, { transaction });

        // Commit transaction only if all operations succeed
        await transaction.commit();

        return {
            success: true,
            message: `Événement ${eventId} déplacé vers emplacement ${emplacementId}`,
            data: {
                eventId,
                newEmplacement: emplacementId,
                previousEmplacement: event.id_emplacement,
                replacedEvent: currentEventOnEmplacement ? currentEventOnEmplacement.id : null
            }
        };

    } catch (error) {
        await transaction.rollback();
        console.error("Erreur détaillée:", error);
        throw error; // Propager l'erreur pour une gestion centralisée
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


module.exports = {
    getDataMap,
    getDataMapAdminEmplacment,
    setActivitySurEmplacement,
    getDataMapAdminEvent: getDataMapAdminEmplacementVide,
    getDataMapAdminEmplacementAvecEvent,
    getDataMapAdminEvantSansEmplacment,
    removeEventFromEmplacement
};
