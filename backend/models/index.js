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

// Charger tous les modèles
fs.readdirSync(__dirname)
    .filter(function (file) {
        return (file.indexOf('.') !== 0) && (file !== "index.js");
    })
    .forEach(function (file) {
        let model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
        db[model.name] = model;
    });

// Associer les modèles
Object.keys(db).forEach(modelName => {
    if (db[modelName].associate) {
        db[modelName].associate(db);
    }
});


// Associer explicitement les modèles FAQ et FaqCategory
db.FaqCategory.hasMany(db.FAQ, { foreignKey: 'categoryId' });
db.FAQ.belongsTo(db.FaqCategory, { foreignKey: 'categoryId' });

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;

const {UserType, User , Language, Emplacement,EventType,Event,EventDate, Product, InscriptionsDefile,Registration} = require('../models');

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
                userTypeId: 2
            }
        });

        await User.findOrCreate({
            where: {emailId: 'organizer@organizer.com'}, defaults: {
                firstName: 'organizer', lastName: 'organizer', emailId: 'organizer@organizer.com', password: 'organizer', userTypeId: 3
            }
        });

        await User.findOrCreate({
            where: {emailId: 'john.client@example.com' },
            defaults: {
                firstName: 'John',
                lastName: 'Client',
                emailId: 'john.client@example.com',
                password: 'password123',
                userTypeId: 1
            }
        });

        await User.findOrCreate({
            where: {emailId: 'alice.martin@example.com' },
            defaults: {
                firstName: 'Alice',
                lastName: 'Martin',
                emailId: 'alice.martin@example.com',
                password: 'alicepass',
                userTypeId: 1
            }
        });

        await User.findOrCreate({
            where: {emailId: 'bob.dupont@example.com' },
            defaults: {
                firstName: 'Bob',
                lastName: 'Dupont',
                emailId: 'bob.dupont@example.com' ,
                password: 'bobsecure',
                userTypeId: 1
            }
        });

        await User.findOrCreate({
            where: {emailId: 'sophie.lambert@example.com' },
            defaults: {
                firstName: 'Sophie',
                lastName: 'Lambert',
                emailId: 'sophie.lambert@example.com',
                password: 'sophie123',
                userTypeId: 1
            }
        });

        // Providers (type 2)
        await User.findOrCreate({
            where: {emailId: 'comite@example.com' },
            defaults: {
                firstName: 'Comité',
                lastName: 'des Fêtes',
                emailId: 'comite@example.com',
                password: 'securepassword',
                userTypeId: 2
            }
        });

        await User.findOrCreate({
            where: {emailId: 'jean.marchand@example.com' },
            defaults: {
                firstName: 'Jean',
                lastName: 'Marchand',
                emailId: 'jean.marchand@example.com',
                password: 'marchandpass',
                userTypeId: 2
            }
        });

        await User.findOrCreate({
            where: {emailId: 'emma.dubois@example.com' },
            defaults: {
                firstName: 'Emma',
                lastName: 'Dubois',
                emailId: 'emma.dubois@example.com',
                password: 'duboispass',
                userTypeId: 2
            }
        });

        await User.findOrCreate({
            where: {emailId: 'lucien.berger@example.com' },
            defaults: {
                firstName: 'Lucien',
                lastName: 'Berger',
                emailId: 'lucien.berger@example.com',
                password: 'lucienpass',
                userTypeId: 2
            }
        });

        await User.findOrCreate({
            where: {emailId: 'claire.moreau@example.com' },
            defaults: {
                firstName: 'Claire',
                lastName: 'Moreau',
                emailId: 'claire.moreau@example.com',
                password: 'moreaupass',
                userTypeId: 2
            }
        });

        await User.findOrCreate({
            where: {emailId: 'marc.lefebvre@example.com' },
            defaults: {
                firstName: 'Marc',
                lastName: 'Lefebvre',
                emailId: 'marc.lefebvre@example.com',
                password: 'lefebvrepass',
                userTypeId: 2
            }
        });

        await User.findOrCreate({
            where: {emailId: 'nathalie.simon@example.com' },
            defaults: {
                firstName: 'Nathalie',
                lastName: 'Simon',
                emailId: 'nathalie.simon@example.com',
                password: 'simonpass',
                userTypeId: 2
            }
        });

        await User.findOrCreate({
            where: {emailId: 'hugo.fontaine@example.com' },
            defaults: {
                firstName: 'Hugo',
                lastName: 'Fontaine',
                emailId: 'hugo.fontaine@example.com',
                password: 'fontainepass',
                userTypeId: 2
            }
        });

        //language
        await Language.findOrCreate({
            where: { code: 'fr' },
            defaults: { name: 'français' }
        });

        await Language.findOrCreate({
            where: { code: 'en' },
            defaults: { name: 'anglais' }
        });

        //Emplacement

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

        // event type
        const eventTypes = [
            { id: 1, image_url: 'iconRestaration.png', label: 'Restauration' },
            { id: 2, image_url: 'Course.png', label: 'Course' },
            { id: 3, image_url: 'Souvenir.png', label: 'Souvenir' },
            { id: 4, image_url: 'tracteur.jpg', label: 'Tour en Tracteur' }
        ];
        for (const type of eventTypes) {
            await EventType.findOrCreate({
                where: { id: type.id },
                defaults: type
            });
        }

        //event
        const events = [
            { id: 1, provider_id: 5, event_type_id: 1, imageurl: 'iconRestaration.png', id_emplacement: 1, title: 'Buvette', description: 'Dégustez de délicieux en-cas et rafraîchissez-vous !' },
            { id: 2, provider_id: 5, event_type_id: 2, imageurl: 'Course.png', id_emplacement: 2, title: 'Course tracteur', description: 'Prenez les commandes d’un tracteur et affrontez d’autres pilotes !' },
            { id: 3, provider_id: 6, event_type_id: 1, imageurl: 'iconRestaration.png', id_emplacement: 3, title: 'Restauration', description: 'Savourez des plats préparés avec des produits frais et locaux.' },
            { id: 4, provider_id: 8, event_type_id: 3, imageurl: 'Souvenir.png', id_emplacement: 4, title: 'Boutique souvenirs', description: 'Trouvez des articles uniques sur le thème du tracteur.' },
            { id: 5, provider_id: 9, event_type_id: 4, imageurl: 'tracteur.jpg', id_emplacement: 5, title: 'Tour en Tracteur', description: 'Découvrez la campagne lors d’une balade en tracteur.' }
        ];

        for (const event of events) {
            await Event.findOrCreate({
                where: { id: event.id },
                defaults: event
            });
        }

        //eventDate

        const eventDates = [
            { id: 1, event_id: 1, event_date: '2024-07-10' },
            { id: 2, event_id: 2, event_date: '2024-07-11' },
            { id: 3, event_id: 3, event_date: '2024-07-12' },
            { id: 4, event_id: 4, event_date: '2024-07-13' },
            { id: 5, event_id: 5, event_date: '2024-07-14' }
        ];


        for (const date of eventDates) {
            await EventDate.findOrCreate({
                where: { id: date.id },
                defaults: date
            });
        }


        //registration

        const registrations = [
            { id: 1, public_id: 1, event_date_id: 1 },
            { id: 2, public_id: 1, event_date_id: 2 },
            { id: 3, public_id: 2, event_date_id: 3 },
            { id: 4, public_id: 5, event_date_id: 4 },
            { id: 5, public_id: 4, event_date_id: 5 }
        ];

            for (const reg of registrations) {
                await Registration.findOrCreate({
                    where: { id: reg.id },
                    defaults: reg
                });
            }







        //Product
        const products = [
            { price: [12], stock: 50, type: 1, provider_id: 2, image_path: ['https://res.cloudinary.com/dh1jymwrh/image/upload/v1741350152/mug_tractoriste_d1x03r.jpg'], created_at: new Date() },
            { price: [17], stock: 10, type: 1, provider_id: 2, image_path: ['https://res.cloudinary.com/dh1jymwrh/image/upload/v1741350152/casquette_drnyby.jpg'], created_at: new Date() },
            { price: [65], stock: 10, type: 1, provider_id: 2, image_path: ['https://res.cloudinary.com/dh1jymwrh/image/upload/v1741350152/tracteur_miniature_t2cpqc.jpg'], created_at: new Date() },
            { price: [12.50], stock: 100, type: 2, provider_id: 3, image_path: ['/images_repas/Burger.jpg'], created_at: new Date() },
            { price: [9.00], stock: 100, type: 2, provider_id: 3, image_path: ['/images_repas/salade.png'], created_at: new Date() },
            { price: [15.00], stock: 100, type: 2, provider_id: 3, image_path: ['/images_repas/gril.jpg'], created_at: new Date() },
            { price: [10.50], stock: 100, type: 2, provider_id: 3, image_path: ['/images_repas/vegan.jpg'], created_at: new Date() },
            { price: [6.50], stock: 100, type: 2, provider_id: 3, image_path: ['/images_repas/tarte_pomme.jpeg'], created_at: new Date() },
            { price: [4.00], stock: 100, type: 2, provider_id: 1, image_path: ['/images_repas/biere.jpeg'], created_at: new Date() }
        ];

        for (const product of products) {
            await Product.findOrCreate({
                where: {
                    provider_id: product.provider_id,
                    image_path: product.image_path
                },
                defaults: product,

            });
        }

        //inscription
        const inscriptions = [
            {
                nom: 'Dupont',
                prenom: 'Jean',
                email: 'jean.dupont@example.com',
                presentation: "Fermier passionné par l'agriculture durable et la mécanique des tracteurs.",
                confirmee: false
            },
            {
                nom: 'Martin',
                prenom: 'Marie',
                email: 'marie.martin@example.com',
                presentation: "Créatrice de costumes pour les fêtes rurales, j'adore les festivals agricoles.",
                confirmee: false
            },
            {
                nom: 'Lemoine',
                prenom: 'Paul',
                email: 'paul.lemoine@example.com',
                presentation: "Mécanicien spécialisé dans les tracteurs vintage, toujours prêt pour les fêtes de la moisson.",
                confirmee: true
            },
            {
                nom: 'Tremblay',
                prenom: 'Sophie',
                email: 'sophie.tremblay@example.com',
                presentation: "Je participe aux compétitions de tonte de foin et aux événements locaux agricoles.",
                confirmee: false
            }
        ];
        for (const inscription of inscriptions) {
            await InscriptionsDefile.findOrCreate({
                where: { email: inscription.email }, // Vérifie l'unicité via l'email
                defaults: inscription,

            });
        }

        // Insertion des données de la FAQ
        const faqs = [
            { question: 'Qu\'est-ce qu\'un tracteur ?', answer: 'Un tracteur est un véhicule utilisé principalement pour les travaux agricoles, notamment pour labourer, semer et récolter.' },
            { question: 'Comment s\'inscrire à un événement ?', answer: 'Pour s\'inscrire à un événement, vous devez vous connecter à votre compte et choisir un événement disponible. Vous pouvez ensuite sélectionner la date de l\'événement et confirmer votre inscription.' },
            { question: 'Quels types d\'événements sont organisés ?', answer: 'Nous organisons divers événements tels que des courses de tracteurs, des visites guidées en tracteur, des repas locaux et des ateliers agricoles.' },
            { question: 'Puis-je annuler mon inscription ?', answer: 'Oui, vous pouvez annuler votre inscription jusqu\'à 24 heures avant l\'événement. Après ce délai, aucune annulation n\'est possible.' }
        ];

        for (const faq of faqs) {
            await FAQ.findOrCreate({
                where: { question: faq.question },  // Vérifie l'unicité de la question
                defaults: faq
            });
        }


        console.log('Initial data have been inserted or already exist!');
    } catch (error) {
        console.error('Error inserting initial data:', error);
    }
}

insertInitialData();