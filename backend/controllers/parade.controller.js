const paradeRegistrationService = require('../services/parade.service');

exports.insertParadeRegistration = async (req, res) => {
    const tractorBrand = req.body.tractorBrand;
    const tractorModel = req.body.tractorModel;
    const tractorHorsepower = req.body.tractorHorsepower;
    const userId = req.body.userId;

    try {
        await paradeRegistrationService.insertParadeRegistration(tractorBrand, tractorModel, tractorHorsepower, userId);
        res.status(200).send('Parade registration successfully inserted !');
    } catch (error) {
        console.error('Error while inserting the parade registration:', error);
        res.status(500).send('Error while inserting the parade registration.');
    }
};
