const bcrypt = require('bcryptjs');
const {User} = require('../models');

exports.getUserById = async (id) => {
    try {
        return await User.findByPk(id);
    } catch (err) {
        throw new Error(err.message);
    }
};

exports.updateUser = async (id, data) => {
    try {
        let [updatedCount, updatedUser] = await User.update(data, {
            where: {id: id}, returning: true
        });

        if (!updatedCount) {
            return null;
        }

        const {firstName, lastName, emailId} = updatedUser[0];

        return {firstName, lastName, emailId};
    } catch (err) {
        throw new Error(err.message);
    }
};

exports.changeUserPassword = async (id, currentPassword, newPassword) => {
    try {
        const user = await User.findByPk(id);
        if (!user) return false;

        const passwordMatch = await bcrypt.compare(currentPassword, user.password);
        if (!passwordMatch) return false;

        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();

        return true;
    } catch (error) {
        throw new Error(error.message);
    }
};

exports.deleteUser = async (id) => {
    try {
        let deleted = await User.destroy({
            where: {id: id}
        });

        if (!deleted) {
            return null;
        }

        return {message: 'User deleted successfully'};
    } catch (err) {
        throw new Error(err.message);
    }
}
