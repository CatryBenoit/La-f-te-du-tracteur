const db = require('../config/db.config');
const {Event, EventDate, User, Registration, Defileur } = require('../models');
const {Sequelize} = require("sequelize");

exports.createEvent = async ({title, description, providerId, image_path}) => {
    return await Event.create({
        title: title, description: description, provider_id: providerId, image_path: image_path,
    });
};

exports.getProvider = async (providerId) => {
    return await User.findOne({
        where: {
            id: providerId
        }
    })
};


exports.getProviders = async () => {
    return await User.findAll({
        where: {
            userTypeId: 2
        }
    });
}

exports.getProviderEvents = async (providerId) => {
    return await Event.findAll({
        where: {
            provider_id: providerId,
        }, include: [{
            model: EventDate, as: 'schedules',  // Alias pour les dates de l'événement
            attributes: ['id', 'start_time', 'end_time']
        }]
    });
}

exports.updateEvent = async (eventId, eventData) => {
    const {title, description} = eventData;
    const query = `
        UPDATE event
        SET title       = $1,
            description = $2
        WHERE id = $3
        RETURNING *`;
    const values = [title, description, eventId];
    const result = await db.query(query, values);
    return result.rows[0];
};

exports.deleteEvent = async (eventId) => {
    try {
        const deletedRowCount = await Event.destroy({
            where: { id: eventId }
        });

        return deletedRowCount > 0; // Retourne true si une ligne a été supprimée, sinon false
    } catch (error) {
        console.error("Erreur lors de la suppression de l'événement :", error);
        throw error;
    }
};

exports.addEventDate = async (eventId, startTime, endTime) => {
    try {
        return await EventDate.create({
            event_id: eventId, start_time: startTime, end_time: endTime
        });
    } catch (error) {
        console.error("Erreur lors de l'ajout d'un EventDate :", error);
        throw error;
    }
};

exports.updateEventDate = async (dateId, eventDate) => {
    const query = 'UPDATE event_date SET event_date = $1 WHERE id = $2 RETURNING *';
    const values = [eventDate, dateId];
    const result = await db.query(query, values);
    return result.rows[0];
};

exports.deleteEventDate = async (dateId) => {
    // Recherche et suppression de l'événement dans la table `EventDate`
    const eventDate = await EventDate.findOne({
        where: {id: dateId}
    });

    // Si l'élément existe, on le supprime
    if (eventDate) {
        await eventDate.destroy();
        return true;
    }

    return false;
}

exports.registerEvent = async (registrationData) => {
    const { clientId, eventDateId } = registrationData;

    return await Registration.create({
        public_id: clientId,
        event_date_id: eventDateId
    });
};


exports.cancelRegistration = async (registrationId) => {
    try {const result = await Registration.destroy({
            where: {
                id: registrationId
            }
        });

        if (result === 0) {
            throw new Error('Enregistrement non trouvé');
        }

        return true;
    } catch (error) {
        console.error('Erreur lors de la suppression de l\'enregistrement:', error);
        throw error;
    }
};

exports.loadPlanning = async (userId) => {
    try {
        const registrations = await Registration.findAll({
            where: { public_id: userId },
            include: [
                {
                    model: EventDate,
                    attributes: ['id', 'start_time', 'end_time'],
                    include: [
                        {
                            model: Event,
                            attributes: ['id', 'title', 'description', 'image_path'],
                        }
                    ]
                }
            ]
        });

        return registrations;
    } catch (error) {
        console.error("Erreur lors du chargement du planning :", error);
        throw new Error("Impossible de charger le planning.");
    }
};

exports.increaseCounter = async (id) => {
    try {
        return User.increment('counter', {
            by: 1,
            where: {
                id: id
            }
        });
    } catch (error) {
        console.error("Erreur lors de l'incrémentation du compteur :", error);
        throw new Error("Impossible d'incrémenter le compteur.");
    }
}

exports.getCounter = async (id) => {
    try {
        const user = await User.findByPk(id);

        return user.counter;
    } catch (error) {
        console.error("Erreur lors de la récupération du compteur :", error);
        throw new Error("Impossible de récupérer le compteur.");
    }
}

exports.getParticipants = async () => {
    try {
        return Defileur.findAll();
    } catch (error) {
        console.error("Erreur lors de la récupération des participants :", error);
        throw new Error("Impossible de récupérer les participants.");
    }
}

exports.getEventsData = async () => {
    return await Event.findAll({
        attributes: [
            'id',
            'title',
            [Sequelize.fn('COUNT', Sequelize.col('schedules.Registrations.id')), 'registration_count']
        ],
        include: [
            {
                model: EventDate,
                as: 'schedules',
                attributes: [],
                include: [
                    {
                        model: Registration,
                        attributes: []
                    }
                ]
            }
        ],
        group: ['Event.id'],
        order: [['id', 'ASC']]
    });
}
