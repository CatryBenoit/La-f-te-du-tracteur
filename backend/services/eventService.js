const db = require('../config/db.config');
const {Event, EventDate} = require('../models');

exports.createEvent = async ({title, description, providerId, image_path}) => {
    return await Event.create({
        title: title, description: description, provider_id: providerId, image_path: image_path,
    });
};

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
    const {clientId, eventDateId} = registrationData;
    const query = 'INSERT INTO registration (client_id, event_date_id) VALUES ($1, $2) RETURNING *';
    const values = [clientId, eventDateId];
    const result = await db.query(query, values);
    return result.rows[0];
};

exports.cancelRegistration = async (registrationId) => {
    const query = 'DELETE FROM registration WHERE id = $1';
    await db.query(query, [registrationId]);
    return true;
};
