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
        return (file.indexOf('.') !== 0) && (file !== "index.js")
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

        const emplacements = [
            { id: 1, lat: 47.19231462111028, lon: 6.510297778716847 },
            { id: 2, lat: 47.19219394617009, lon: 6.510189482064481 },
            { id: 3, lat: 47.19205554542494, lon: 6.510353673763238 },
            { id: 4, lat: 47.192006721344924, lon: 6.5101650279816825 },
            { id: 5, lat: 47.191847753261214, lon: 6.509701907295282 },
            { id: 6, lat: 47.19237050106173, lon: 6.508623148075889 },
            { id: 7, lat: 47.19146173477216, lon: 6.505773303271907 },
            { id: 8, lat: 47.191636029645274, lon: 6.50806373409583 }
        ];

        for (const emp of emplacements) {
            await Emplacement.findOrCreate({
                where: { id: emp.id },
                defaults: emp
            });
        }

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