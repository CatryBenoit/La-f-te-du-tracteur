const eventService = require('../services/eventService');
const cloudinary = require("../config/cloudinary");

exports.createEvent = async (req, res) => {
    const { title, description } = req.body;
    const userId = req.user.id;

    let image_path = null;
    if (req.file) {
        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                {folder: "events"},
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            ).end(req.file.buffer);
        });

        image_path = result.secure_url;
        console.log("image path : "+image_path)
    }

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
            image_path: image_path
        });

        res.status(201).json(newEvent);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getProvider = async (req, res) => {
    const userId = req.params.id;

    try {
        const data = await eventService.getProvider(userId);
        if (!data) {
            return res.status(404).json({ error: `Provider with id ${userId} not found.` });
        }
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.getProviders = async (req, res) => {
    try {
        const data = await eventService.getProviders();
        data.map(event => event.toJSON());

        res.status(200).json({data});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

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
    const { eventId } = req.body;
    const { startTime } = req.body;
    const { endTime } = req.body;

    if (!eventId || !startTime || !endTime) {
        return res.status(400).json({
            error: 'Missing required fields: eventId or startTime or endTime.',
        });
    }

    try {
        const result = await eventService.addEventDate(eventId, startTime, endTime);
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
    const dateId = req.params.id;

    if (!dateId) {
        return res.status(400).json({ error: 'Missing required field: dateId.' });
    }

    try {
        const deleted = await eventService.deleteEventDate(dateId);
        if (!deleted) {
            return res.status(404).json({ error: `Event date with id ${dateId} not found.` });
        }
        res.status(204).send();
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

exports.loadPlanning = async (req, res) => {
    const userId = req.params.id;

    try {
        const data = await eventService.loadPlanning(userId);
        if (!data) {
            return res.status(404).json({ error: `User with id ${userId} not found.` });
        }
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.increaseCounter = async (req, res) => {
    try {
    const id = req.params.id;

    if (!id) {
        return res.status(400).json({ error: 'Missing required field: eventId.' });
    }


        const result = await eventService.increaseCounter(id);
        if (!result) {
            return res.status(404).json({ error: `Provider with id ${id} not found.` });
        }
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.getCounter = async (req, res) => {
    try {
        const id = req.params.id;

        if (!id) {
            return res.status(400).json({ error: 'Missing required field: eventId.' });
        }

        const result = await eventService.getCounter(id);
        if (!result) {
            return res.status(404).json({ error: `Provider with id ${id} not found.` });
        }
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.getParticipants = async (req, res) => {
    try {
        const data = await eventService.getParticipants();
        if (!data) {
            return res.status(404).json({ error: `Participants not found.` });
        }
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.getEventsData = async (req, res) => {
    try {
        const data = await eventService.getEventsData();
        if (!data) {
            return res.status(404).json({ error: `Events not found.` });
        }
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}