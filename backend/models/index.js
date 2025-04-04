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

const { User, UserType, Event, EventDate, Registration, Product, Emplacement, Faq, FaqCategory, Newsletter } = require('../models');

async function insertInitialData() {
    try {
        // Insérer des types d'utilisateur
        await UserType.findOrCreate({ where: { id: 1, type: 'public' } });
        await UserType.findOrCreate({ where: { id: 2, type: 'provider' } });
        await UserType.findOrCreate({ where: { id: 3, type: 'organizer' } });

        await User.findOrCreate({
            where: { emailId: 'public@public.com' }, defaults: {
                firstName: 'public', lastName: 'public', emailId: 'public@public.com', password: 'public', userTypeId: 1
            }
        });

        await User.findOrCreate({
            where: { emailId: 'provider@provider.com' }, defaults: {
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

        const productsData = [
            {
                name: 'Mug Tractoriste du dimanche',
                description: 'Ce mug robuste arbore un dessin humoristique d’un tracteur dans un champ. Idéal pour commencer la journée avec un bon café avant de grimper sur le tracteur !',
                price: 12,
                stock: 50,
                type: 1,
                provider_id: 2,
                image_path: 'https://res.cloudinary.com/dh1jymwrh/image/upload/v1741350152/mug_tractoriste_d1x03r.jpg'
            },
            {
                name: 'Casquette Champion des Labours',
                description: 'Une casquette réglable brodée avec un petit tracteur et le texte Champion des Labours. Parfaite pour protéger du soleil en plein champ ou pour se la jouer stylé à la fête.',
                price: 17,
                stock: 10,
                type: 1,
                provider_id: 2,
                image_path: 'https://res.cloudinary.com/dh1jymwrh/image/upload/v1741350152/casquette_drnyby.jpg'
            },
            {
                name: 'Miniature de tracteur en métal',
                description: 'Une réplique miniature 1/32 du JOHN DEERE 6250R W7836 WIKING. Un incontournable pour les collectionneurs ou les amateurs de belles mécaniques agricoles.',
                price: 65,
                stock: 10,
                type: 1,
                provider_id: 2,
                image_path: 'https://res.cloudinary.com/dh1jymwrh/image/upload/v1741350152/tracteur_miniature_t2cpqc.jpg'
            },
            {
                name: 'Porte clé de tracteur',
                description: 'Un porte clé de tracteur Claas Xerion 5000 Trac TS UH5859 en métal.',
                price: 8.9,
                stock: 20,
                type: 1,
                provider_id: 2,
                image_path: 'https://res.cloudinary.com/dh1jymwrh/image/upload/v1742561241/products/eqeixfka9vstxlrptzcb.jpg'
            },
            {
                name: 'Sac en toile écologique',
                description: 'Sac réutilisable en coton bio, parfait pour les courses.',
                price: 9.99,
                stock: 120,
                type: 1,
                provider_id: 1,
                image_path: 'https://res.cloudinary.com/dh1jymwrh/image/upload/v1742563380/sac_tracteur_yp6lrg.jpg'
            },
            {
                name: 'Burger du fermier',
                description: 'Un burger savoureux préparé avec des produits locaux, servi avec des frites croustillantes.',
                price: 12.50,
                stock: 50,
                type: 2,
                provider_id: 1,
                image_path: 'https://res.cloudinary.com/dh1jymwrh/image/upload/v1743707264/Burger_lf5stb.jpg'
            },
            {
                name: 'Salade campagnarde',
                description: 'Une salade fraîche avec des légumes de saison, du fromage de chèvre et des noix.',
                price: 9.00,
                stock: 50,
                type: 2,
                provider_id: 1,
                image_path: 'https://res.cloudinary.com/dh1jymwrh/image/upload/v1743707264/salade_qsonu4.jpg'
            },
            {
                name: 'Tractor Grill',
                description: 'Une généreuse assiette de viande grillée (steak, saucisse, poulet), accompagnée de pommes de terre sautées.',
                price: 15.00,
                stock: 50,
                type: 2,
                provider_id: 1,
                image_path: 'https://res.cloudinary.com/dh1jymwrh/image/upload/v1743707264/gril_n0coob.jpg'
            },
            {
                name: 'Assiette végétarienne',
                description: 'Un plat équilibré avec des légumes rôtis, du riz basmati et une sauce aux herbes.',
                price: 10.50,
                stock: 50,
                type: 2,
                provider_id: 1,
                image_path: 'https://res.cloudinary.com/dh1jymwrh/image/upload/v1743707264/vegan_bdod0r.jpg'
            },
            {
                name: 'Dessert gourmand',
                description: 'Un trio de desserts : tarte aux pommes, mousse au chocolat et panna cotta à la vanille.',
                price: 6.50,
                stock: 50,
                type: 2,
                provider_id: 1,
                image_path: 'https://res.cloudinary.com/dh1jymwrh/image/upload/v1743707264/tarte_pomme_l6sok1.jpg'
            },
            {
                name: 'Boisson artisanale',
                description: 'Un choix de boissons artisanales : cidre local, bière de la ferme ou jus de pommes frais.',
                price: 4.00,
                stock: 50,
                type: 2,
                provider_id: 1,
                image_path: 'https://res.cloudinary.com/dh1jymwrh/image/upload/v1743707264/biere_ttzea8.jpg'
            },
        ];

        // Utilisation de findOrCreate pour chaque produit
        for (const productData of productsData) {
            await Product.findOrCreate({
                where: { name: productData.name }, // Critère de recherche
                defaults: productData               // Données à créer si non trouvé
            });
        }

        await User.findOrCreate({
            where: {emailId: 'organizer@organizer.com'}, defaults: {
                firstName: 'organizer', lastName: 'organizer', emailId: 'organizer@organizer.com', password: 'organizer', userTypeId: 3
            }
        });

        // Insérer des catégories FAQ
        await FaqCategory.findOrCreate({
            where: { id: 1 },
            defaults: { label: 'Lieux et date' }
        });
        await FaqCategory.findOrCreate({
            where: { id: 2 },
            defaults: { label: 'Activités' }
        });
        await FaqCategory.findOrCreate({
            where: { id: 3 },
            defaults: { label: 'Stands' }
        });

        // Insérer des questions/réponses FAQ
        const faqData = [
            { categoryId: 1, question: 'Où se passe la fête du tracteur ?', answer: 'La fête du tracteur se déroule à La Sommette.' },
            { categoryId: 1, question: 'Quand se déroule la fête du tracteur ?', answer: 'La fête du tracteur se déroulera le dimanche 7 septembre 2025.' },
            { categoryId: 1, question: 'Comment se rendre à la fête du tracteur ?', answer: 'Vous pouvez vous rendre à la fête du tracteur en voiture.' },
            { categoryId: 1, question: 'Y a-t-il un parking sur place ?', answer: 'Un grand parking vous attend sur place.' },
            { categoryId: 2, question: 'Où voir les activités proposées ?', answer: 'Consultez la section "Activités" pour découvrir toutes les activités à découvrir le jour J.' },
            { categoryId: 2, question: 'Comment s\'inscrire au défilé ?', answer: 'Un formulaire sera prochainement mis à disposition pour vous inscrire.' },
            { categoryId: 3, question: 'Quels types de stands seront présents ?', answer: 'Vous trouverez des stands de produits locaux, des stands alimentaires, et des stands artisanaux.' },
            { categoryId: 3, question: 'Est-ce qu\'il y aura des stands alimentaires ?', answer: 'Oui, plusieurs stands alimentaires proposeront des plats et des boissons tout au long de la journée.' }
        ];

        for (const faq of faqData) {
            await Faq.findOrCreate({
                where: { question: faq.question },
                defaults: { categoryId: faq.categoryId, answer: faq.answer }
            });
        }

        // Insérer un email dans la table newsletter pour tester
        await Newsletter.findOrCreate({
            where: { email: 'romainarnouxsecond@gmail.com' },
            defaults: { email: 'romainarnouxsecond@gmail.com' }
        });

        console.log('Données initiales insérées avec succès!');
    } catch (error) {
        console.error('Erreur lors de l\'insertion des données initiales:', error);
    }
}

insertInitialData().then(() => {
    console.log("Données initiales insérées.");
}).catch(err => {
    console.error("Erreur dans l'insertion des données initiales:", err);
});
