const eventService = require('../services/eventService');

exports.createEvent = async (req, res) => {
    const { title, description } = req.body;
    const userId = req.user.id;

    if (!title || !description) {
        return res.status(400).json({
            error: 'Missing required fields: title or description.',
        });
    }

    try {
        const newEvent = await eventService.createEvent({
            title,
            description,
            providerId: userId,
        });

        res.status(201).json(newEvent);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getProviderEvents = async (req, res) => {
    const userId = req.params.id;

    try {
        const data = await eventService.getProviderEvents(userId);
        data.map(event => event.toJSON());

        res.status(200).json({data});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.updateEvent = async (req, res) => {
    const { id } = req.params;
    const { title, description } = req.body;

    if (!id || !title || !description) {
        return res.status(400).json({
            error: 'Missing required fields: id, title, or description.',
        });
    }

    try {
        const result = await eventService.updateEvent(id, req.body);
        if (!result) {
            return res.status(404).json({ error: `Event with id ${id} not found.` });
        }
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteEvent = async (req, res) => {
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({ error: 'Missing required field: id.' });
    }

    try {
        const deleted = await eventService.deleteEvent(id);
        if (!deleted) {
            return res.status(404).json({ error: `Event with id ${id} not found.` });
        }
        res.status(200).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.addEventDate = async (req, res) => {
    const { eventId } = req.params;
    const { eventDate } = req.body;

    if (!eventId || !eventDate) {
        return res.status(400).json({
            error: 'Missing required fields: eventId or eventDate.',
        });
    }

    try {
        const result = await eventService.addEventDate(eventId, eventDate);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateEventDate = async (req, res) => {
    const { dateId } = req.params;
    const { eventDate } = req.body;

    if (!dateId || !eventDate) {
        return res.status(400).json({
            error: 'Missing required fields: dateId or eventDate.',
        });
    }

    try {
        const result = await eventService.updateEventDate(dateId, eventDate);
        if (!result) {
            return res.status(404).json({ error: `Event date with id ${dateId} not found.` });
        }
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteEventDate = async (req, res) => {
    const { dateId } = req.params;

    if (!dateId) {
        return res.status(400).json({ error: 'Missing required field: dateId.' });
    }

    try {
        const deleted = await eventService.deleteEventDate(dateId);
        if (!deleted) {
            return res.status(404).json({ error: `Event date with id ${dateId} not found.` });
        }
        res.status(200).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.registerEvent = async (req, res) => {
    const { clientId, eventDateId } = req.body;
    if (!clientId || !eventDateId) {
        return res.status(400).json({
            error: 'Missing required fields: clientId or eventDateId.',
        });
    }

    try {
        const result = await eventService.registerEvent(req.body);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.cancelRegistration = async (req, res) => {
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({ error: 'Missing required field: id.' });
    }

    try {
        const deleted = await eventService.cancelRegistration(id);
        if (!deleted) {
            return res.status(404).json({ error: `Registration with id ${id} not found.` });
        }
        res.status(200).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
