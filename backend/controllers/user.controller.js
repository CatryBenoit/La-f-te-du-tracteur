const userService = require('../services/user.service');

exports.insertUser = async (req, res) => {
    const name = req.body.name;
    const firstName = req.body.firstName;
    const password = req.body.password;
    const mail = req.body.mail;
    const idUserType = req.body.idUserType

    try {
        await userService.insertUser(name, firstName, password, mail, idUserType);
        res.status(200).send('User successfully inserted !');
    } catch (error) {
        console.error('Error while inserting a new user:', error);
        res.status(500).send('Error while inserting a new user.');
    }
};
