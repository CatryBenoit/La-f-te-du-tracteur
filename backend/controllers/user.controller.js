const userService = require('../services/user.service');

exports.addUser = async (req, res) => {
    const { name, login, password, email, typeId } = req.body;
    if (!name || !login || !password || !email || !typeId) {
        return res.status(400).json({
            error: 'Missing required fields: name, login, password, email, or typeId.',
        });
    }

    try {
        const result = await userService.addUser(req.body);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateUser = async (req, res) => {
    const { id } = req.params;
    const { name, login, password, email, typeId } = req.body;

    if (!id || !name || !login || !password || !email || !typeId) {
        return res.status(400).json({
            error: 'Missing required fields: id, name, login, password, email, or typeId.',
        });
    }

    try {
        const result = await userService.updateUser(id, req.body);
        if (!result) {
            return res.status(404).json({ error: `User with id ${id} not found.` });
        }
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteUser = async (req, res) => {
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({ error: 'Missing required field: id.' });
    }

    try {
        const deleted = await userService.deleteUser(id);
        if (!deleted) {
            return res.status(404).json({ error: `User with id ${id} not found.` });
        }
        res.status(200).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getUserById = async (req, res) => {
    const userId = req.params.id;

    try {
        const user = await userService.getUserById(userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};