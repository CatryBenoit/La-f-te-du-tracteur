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

        console.log('Initial users and user types have been inserted or already exist!');
    } catch (error) {
        console.error('Error inserting initial data:', error);
    }
}

insertInitialData();