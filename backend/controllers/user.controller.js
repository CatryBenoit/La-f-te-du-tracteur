const userService = require('../services/user.service');
const cloudinary = require("../config/cloudinary");

exports.getUser = async (req, res) => {
    const id = req.user.id;

    try {
        const user = await userService.getUserById(id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const { password, createdAt, updatedAt, ...userInfo } = user.dataValues;

        res.status(200).json(userInfo);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateUser = async (req, res) => {
    const id = req.user.id;

    console.log(req.body);

    let image_path = null;
    if (req.file) {
        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                {folder: "users"},
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            ).end(req.file.buffer);
        });

        image_path = result.secure_url;
        console.log("image path : "+image_path)
    }

    /*const { firstName, lastName, emailId } = req.body;

    if (!firstName || !lastName || !emailId ) {
        return res.status(400).json({
            error: 'Missing required fields: id, name, login, password, email, or typeId.',
        });
    }*/

    req.body.imageUrl = image_path;

    try {
        const updatedUser = await userService.updateUser(id, req.body);

        if (!updatedUser) {
            return res.status(404).json({ error: `User with id ${id} not found.` });
        }

        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.changePassword = async (req, res) => {
    try {
        const id = req.user.id;
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({ error: 'Current password and new password are required.' });
        }

        const isUpdated = await userService.changeUserPassword(id, currentPassword, newPassword);

        if (!isUpdated) {
            return res.status(400).json({ error: 'Incorrect current password or update failed.' });
        }

        res.status(200).json({ message: 'Password updated successfully.' });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteUser = async (req, res) => {
    const id = req.user.id;

    try {
        const deleted = await userService.deleteUser(id);
        if (!deleted) {
            return res.status(404).json({ error: `User with id ${id} not found.` });
        }
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
