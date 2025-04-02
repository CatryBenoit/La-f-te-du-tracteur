const { Sequelize } = require('sequelize');
const fs = require("fs");
const path = require("path");
const config = require('../config/db.config');

const sequelize = new Sequelize(config.database, config.username, config.password, {
    host: config.host,
    port: config.port,
    dialect: config.dialect
});

const db = {};

fs.readdirSync(__dirname)
    .filter(function (file) {
        return (file.indexOf('.') !== 0) && (file !== "index.js");
    })
    .forEach(function (file) {
        let model = require(path.join(__dirname, file))(sequelize);
        db[model.name] = model;
    });

Object.keys(db).forEach(function (modelName) {
    if ("associate" in db[modelName]) {
        db[modelName].associate(db);
    }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;

const {User, UserType, Event, EventDate, Registration} = require('../models');

async function insertInitialData() {
    try {
        await UserType.findOrCreate({where: {id: 1, type: 'public'}});
        await UserType.findOrCreate({where: {id: 2, type: 'provider'}});
        await UserType.findOrCreate({where: {id: 3, type: 'organizer'}});

        await User.findOrCreate({
            where: {emailId: 'public@public.com'}, defaults: {
                firstName: 'public', lastName: 'public', emailId: 'public@public.com', password: 'public', userTypeId: 1
            }
        });

        await User.findOrCreate({
            where: {emailId: 'provider@provider.com'}, defaults: {
                firstName: 'provider',
                lastName: 'provider',
                emailId: 'provider@provider.com',
                password: 'provider',
                title: 'Provider',
                description: 'I am a provider',
                userTypeId: 2
            }
        });

        await User.findOrCreate({
            where: {emailId: 'organizer@organizer.com'}, defaults: {
                firstName: 'organizer', lastName: 'organizer', emailId: 'organizer@organizer.com', password: 'organizer', userTypeId: 3
            }
        });




        // Insérer des événements pour l'utilisateur avec ID 1
        const event1 = await Event.findOrCreate({
            where: { title: 'Course de Tracteurs' },
            defaults: {
                title: 'Course de Tracteurs',
                description: 'Une course épique où les meilleurs tracteurs s’affrontent !',
                provider_id: 2
            }
        });

        const event2 = await Event.findOrCreate({
            where: { title: 'Exposition de Tracteurs Anciens' },
            defaults: {
                title: 'Exposition de Tracteurs Anciens',
                description: 'Venez découvrir les plus beaux modèles de tracteurs du siècle dernier.',
                provider_id: 2
            }
        });

        const event3 = await Event.findOrCreate({
            where: { title: 'Concours du Plus Beau Tracteur' },
            defaults: {
                title: 'Concours du Plus Beau Tracteur',
                description: 'Les agriculteurs locaux viennent exposer leurs plus belles machines !',
                provider_id: 2
            }
        });

        // Insérer des dates associées aux événements
        const eventDate1 = await EventDate.findOrCreate({
            where: { event_id: event1[0].id, start_time: '13:00:00', end_time: '15:00:00' },
            defaults: { event_id: event1[0].id, start_time: '13:00:00', end_time: '15:00:00' }
        });

        const eventDate2 = await EventDate.findOrCreate({
            where: { event_id: event2[0].id, start_time: '13:00:00', end_time: '15:00:00' },
            defaults: { event_id: event2[0].id, start_time: '13:00:00', end_time: '15:00:00' }
        });

        const eventDate3 = await EventDate.findOrCreate({
            where: { event_id: event3[0].id, start_time: '13:00:00', end_time: '15:00:00' },
            defaults: { event_id: event3[0].id, start_time: '13:00:00', end_time: '15:00:00' }
        });

        // Insérer des inscriptions avec public_id au lieu de client_id
        await Registration.findOrCreate({
            where: { public_id: 1, event_date_id: eventDate1[0].id },
            defaults: { public_id: 1, event_date_id: eventDate1[0].id }
        });

        await Registration.findOrCreate({
            where: { public_id: 1, event_date_id: eventDate2[0].id },
            defaults: { public_id: 1, event_date_id: eventDate2[0].id }
        });

        await Registration.findOrCreate({
            where: { public_id: 1, event_date_id: eventDate3[0].id },
            defaults: { public_id: 1, event_date_id: eventDate3[0].id }
        });




        console.log('Initial users and user types have been inserted or already exist!');
    } catch (error) {
        console.error('Error inserting initial data:', error);
    }
}

insertInitialData();