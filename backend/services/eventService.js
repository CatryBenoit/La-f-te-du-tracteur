const db = require('../config/db.config');
const { Event } = require('../models');

exports.createEvent = async ({ title, description, providerId }) => {
    return await Event.create({
        title: title,
        description: description,
        provider_id: providerId,
    });
};

exports.getProviderEvents = async (providerId) => {
    return await Event.findAll({
        where: {
            provider_id: providerId,
        },
    });
}

exports.updateEvent = async (eventId, eventData) => {
    const { title, description } = eventData;
    const query = `
        UPDATE event 
        SET title = $1, description = $2 
        WHERE id = $3 RETURNING *`;
    const values = [title, description, eventId];
    const result = await db.query(query, values);
    return result.rows[0];
};

exports.deleteEvent = async (eventId) => {
    const query = 'DELETE FROM event WHERE id = $1';
    await db.query(query, [eventId]);
    return true;
};

exports.addEventDate = async (eventId, eventDate) => {
    const query = 'INSERT INTO event_date (event_id, event_date) VALUES ($1, $2) RETURNING *';
    const values = [eventId, eventDate];
    const result = await db.query(query, values);
    return result.rows[0];
};

exports.updateEventDate = async (dateId, eventDate) => {
    const query = 'UPDATE event_date SET event_date = $1 WHERE id = $2 RETURNING *';
    const values = [eventDate, dateId];
    const result = await db.query(query, values);
    return result.rows[0];
};

exports.deleteEventDate = async (dateId) => {
    const query = 'DELETE FROM event_date WHERE id = $1';
    await db.query(query, [dateId]);
    return true;
};

exports.registerEvent = async (registrationData) => {
    const { clientId, eventDateId } = registrationData;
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
