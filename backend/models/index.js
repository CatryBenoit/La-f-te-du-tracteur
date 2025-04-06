const { Sequelize } = require('sequelize');
const fs = require("fs");
const path = require("path");
const config = require('../config/db.config');
require("dotenv").config();
const sequelize = new Sequelize({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    dialect: "postgres",
    logging: false, // Optional: Turn off logging for cleaner output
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

const { User, UserType,EventType, Event, EventDate, Registration, Product, Emplacement, FAQ, FaqCategory, newsletter,Defileur } = require('../models');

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


        //insertion de provider
        const usersData = [
            {
                firstName: 'Alice',
                lastName: 'Doe',
                emailId: 'alice@example.com',
                password: 'password123',
                title: 'Provider',
                description: 'I manage things',
                userTypeId: 3
            },
            {
                firstName: 'Bob',
                lastName: 'Smith',
                emailId: 'bob@example.com',
                password: 'securePass',
                title: 'Provider',
                description: 'I build things',
                userTypeId: 3
            },
            {
                firstName: 'Charlie',
                lastName: 'Johnson',
                emailId: 'charlie@example.com',
                password: 'charliePass',
                title: 'Provider',
                description: 'I provide advice',
                userTypeId: 2
            },
            {
                firstName: 'gege',
                lastName: 'gege',
                emailId: 'gege@example.com',
                password: 'charliePass',
                title: 'Provider',
                description: 'bienvenue',
                userTypeId: 2
            },
            {
                firstName: 'patrik',
                lastName: 'gege',
                emailId: 'gege@example.com',
                password: 'charliePass',
                title: 'Provider',
                description: 'bienvenue',
                userTypeId: 2
            },
            {
                firstName: 'brigite',
                lastName: 'gege',
                emailId: 'gege@example.com',
                password: 'charliePass',
                title: 'Provider',
                description: 'bienvenue',
                userTypeId: 2
            }
        ];

        for (const userData of usersData) {
            await User.findOrCreate({
                where: { emailId: userData.emailId },
                defaults: userData
            });
        }

        





        const emplacements = [
            { id: 1, lat: 47.19231462111028, lon: 6.510297778716847 },
            { id: 2, lat: 47.19219394617009, lon: 6.510189482064481 },
            { id: 3, lat: 47.19205554542494, lon: 6.510353673763238 },
            { id: 4, lat: 47.192006721344924, lon: 6.5101650279816825 },
            { id: 5, lat: 47.191847753261214, lon: 6.509701907295282 },
            { id: 6, lat: 47.19237050106173, lon: 6.508623148075889 },
            { id: 7, lat: 47.19178178843445, lon: 6.509211960069492 },
            { id: 8, lat: 47.191685527108255, lon: 6.508573433686324 },
            { id: 9, lat: 47.191676829354606, lon: 6.507960793507777 },
            { id: 10, lat: 47.19191284028132, lon: 6.508789152059049 },
            { id: 11, lat: 47.1919197789844, lon: 6.507891763628524 },
            { id: 12, lat: 47.192736280633085, lon: 6.510221522053823 },
            { id: 13, lat: 47.19181283484715, lon: 6.508306219679723 },
            { id: 14, lat: 47.19244697265543, lon: 6.5098530473303295 },
            { id: 15, lat: 47.193141787201725, lon: 6.510067540764504 },
            { id: 16, lat: 47.191636029645274, lon: 6.50806373409583 },
        ];

        for (const emp of emplacements) {
            await Emplacement.findOrCreate({
                where: { id: emp.id },
                defaults: emp
            });
        }
        
        // les event type 

        const eventTypesData = [
            {
                image_url: "https://res.cloudinary.com/daafudcay/image/upload/v1743730455/Course_dwdv7y.png",
                label: "Course"
            },
            {
                image_url: "https://res.cloudinary.com/daafudcay/image/upload/v1743730455/47567323-exposition-supporter-cabine-icone-logo-signe-contour-vectoriel_v9dxtx.jpg",
                label: "exposition"
            },
            {
                image_url: "https://res.cloudinary.com/daafudcay/image/upload/v1743731032/1369042_q7ymcx.png",
                label: "Concours"
            },
            {
                image_url: "https://res.cloudinary.com/daafudcay/image/upload/v1743730456/iconRestaration_ynr7zg.webp",
                label: "buvette"
            },
            {
                image_url: "https://res.cloudinary.com/daafudcay/image/upload/v1743730456/iconRestaration_ynr7zg.webp",
                label: "réstoration"
            },
            {
                image_url: "https://res.cloudinary.com/daafudcay/image/upload/v1743730456/431247_uqgk9m.png",
                label: "Concert"
            },
            {
                image_url: "https://res.cloudinary.com/daafudcay/image/upload/v1743730456/Souvenir_fbwjyn.png",
                label: "boutique"
            },
            {
                image_url: "https://res.cloudinary.com/daafudcay/image/upload/v1743730457/activit%C3%A9Enfant_t9hb90.png",
                label: "Animations pour Enfants"
            },
            {
                image_url: "https://res.cloudinary.com/daafudcay/image/upload/v1743730456/pngtree-black-and-white-wine-bottle-and-glass-set-of-six-circle-vector-png-image_7054685_y4xqvm.png",
                label: "Dégustation de Produits du Terroir"
            },
            {
                image_url: "https://res.cloudinary.com/daafudcay/image/upload/v1743730459/tracteur_gxedza.png",
                label: "tours"
            },
        {
            image_url: "https://res.cloudinary.com/daafudcay/image/upload/v1743730457/farmeur_eroysm.png",
                label: "agriculteur"
        }
        ];

        for (const eventType of eventTypesData) {
            await EventType.findOrCreate({
                where: { label: eventType.label },
                defaults: eventType
            });
        }


        //les event
        const eventsData = [
            {
                title: "Buvette Gourmande",
                description: "Envie d’une pause ? La buvette vous accueille avec des snacks délicieux et des boissons pour petits et grands.",
                image_path: "https://res.cloudinary.com/daafudcay/image/upload/v1743730459/buvette_r37gp0.jpg",
                provider_id: 2,
                id_emplacement: 1,
                event_type_id: 4 // buvette
            },
            {
                title: "Course de Tracteurs à Pédales",
                description: "Prends les commandes d’un tracteur à pédales et affronte tes amis dans une course palpitante !",
                image_path: "https://res.cloudinary.com/daafudcay/image/upload/v1743730477/course_tracteur_pedales_2_pwknv3.png",
                provider_id: 3,
                id_emplacement: null,
                event_type_id: 1 // course
            },
            {
                title: "Restauration du Terroir",
                description: "Découvrez nos plats préparés avec des produits frais et locaux. Une vraie pause gourmande !",
                image_path: "restauration.jpg",
                provider_id: 4,
                id_emplacement: 2,
                event_type_id: 5 // réstoration
            },
            {
                title: "Marché des Agriculteurs",
                description: "Un marché avec les meilleurs produits locaux : fromages, miel, légumes frais et bien plus !",
                image_path: "https://res.cloudinary.com/daafudcay/image/upload/v1743732728/salon_agriculture_provence_2022_banniere_htfao0.jpg",
                provider_id: 5,
                id_emplacement: 3,
                event_type_id: 11 // agriculteur
            },
            {
                title: "Concours du Meilleur Laboureur",
                description: "Venez admirer les meilleurs laboureurs en action dans ce concours impressionnant !",
                image_path: "concours_labour.jpg",
                provider_id: 6,
                id_emplacement: null,
                event_type_id: 3 // concours
            },
            {
                title: "Exposition de Tracteurs Anciens",
                description: "Une collection unique de tracteurs anciens restaurés avec soin par des passionnés.",
                image_path: "expo_anciens.jpg",
                provider_id: 2,
                id_emplacement: 4,
                event_type_id: 2 // exposition
            },
            {
                title: "Concert ",
                description: "Un concert live avec des groupes country pour une ambiance festive et conviviale !",
                image_path: "concert_country.jpg",
                provider_id: 3,
                id_emplacement: 5,
                event_type_id: 6 // concert
            },
            {
                title: "Atelier Mécanique pour Enfants",
                description: "Les enfants découvrent les bases de la mécanique en démontant et remontant un mini-tracteur !",
                image_path: "atelier_mecanique.jpg",
                provider_id: 4,
                id_emplacement: 6,
                event_type_id: 8 // animations pour enfants
            },
            {
                title: "Défi de Force des Tracteurs",
                description: "Quel tracteur est le plus puissant ? Assistez à ce défi impressionnant de force et de traction !",
                image_path: "defi_force.jpg",
                provider_id: 5,
                id_emplacement: null,
                event_type_id: 10 // tours
            },
            {
                title: "Animations pour Enfants",
                description: "Des jeux et animations pour amuser les plus jeunes toute la journée !",
                image_path: "https://res.cloudinary.com/daafudcay/image/upload/v1743732616/animation-enfant-1_gzhtdf.jpg",
                provider_id: 6,
                id_emplacement: 7,
                event_type_id: 8 // animations pour enfants
            },
            {
                title: "Dégustation de Produits Locaux",
                description: "Savourez les meilleurs produits locaux : fromages, charcuteries, vins et bien plus encore !",
                image_path: "https://res.cloudinary.com/daafudcay/image/upload/v1743730456/restauration_g26c2j.jpg",
                provider_id: 2,
                id_emplacement: 8,
                event_type_id: 9 // dégustation
            },
            {
                title: "Balade en Tracteur",
                description: "Montez à bord d’un tracteur pour une balade à travers les champs et les paysages agricoles.",
                image_path: "balade_tracteur.jpg",
                provider_id: 3,
                id_emplacement: 9,
                event_type_id: 10 // tours
            },
            {
                title: "Concours d'Épouvantails",
                description: "Votez pour le plus original des épouvantails fabriqués par les habitants du village !",
                image_path: "concours_epouvantails.jpg",
                provider_id: 4,
                id_emplacement: 10,
                event_type_id: 3 // concours
            },
            {
                title: "Démonstration de Moissonneuses",
                description: "Assistez à une démonstration de moissonneuses en pleine action dans un champ de blé.",
                image_path: "demo_moissonneuse.jpg",
                provider_id: 5,
                id_emplacement: null,
                event_type_id: 11 // agriculteur
            },
            {
                title: "Initiation à la Conduite de Tracteur",
                description: "Apprenez à conduire un vrai tracteur avec les conseils de professionnels !",
                image_path: "initiation_tracteur.jpg",
                provider_id: 6,
                id_emplacement: 11,
                event_type_id: 10 // tours
            },
            {
                title: "Spectacle de Voltige Équestre",
                description: "Un spectacle impressionnant alliant chevaux et acrobaties dans une ambiance western.",
                image_path: "voltige_equestre.jpg",
                provider_id: 2,
                id_emplacement: null,
                event_type_id: 7 // boutique (le plus proche, si pas d’autre catégorie)
            }
        ];

        for (const event of eventsData) {
            await Event.findOrCreate({
                where: { title: event.title },
                defaults: event
            });
        }


        const eventDates = [
            { event_id: 1, start_time: "10:00:00", end_time: "18:00:00" }, // Buvette Gourmande
            { event_id: 2, start_time: "11:00:00", end_time: "12:00:00" }, // Course de Tracteurs à Pédales
            { event_id: 3, start_time: "12:00:00", end_time: "14:30:00" }, // Restauration du Terroir
            { event_id: 4, start_time: "09:00:00", end_time: "17:00:00" }, // Marché des Agriculteurs
            { event_id: 5, start_time: "15:00:00", end_time: "16:30:00" }, // Concours du Meilleur Laboureur
            { event_id: 6, start_time: "10:00:00", end_time: "16:00:00" }, // Exposition de Tracteurs Anciens
            { event_id: 7, start_time: "19:00:00", end_time: "21:00:00" }, // Concert
            { event_id: 8, start_time: "13:00:00", end_time: "15:00:00" }, // Atelier Mécanique pour Enfants
            { event_id: 9, start_time: "14:00:00", end_time: "15:30:00" }, // Défi de Force des Tracteurs
            { event_id: 10, start_time: "10:00:00", end_time: "17:00:00" }, // Animations pour Enfants
            { event_id: 11, start_time: "11:30:00", end_time: "13:30:00" }, // Dégustation de Produits Locaux
            { event_id: 12, start_time: "09:30:00", end_time: "10:30:00" }, // Balade en Tracteur
            { event_id: 13, start_time: "16:00:00", end_time: "17:00:00" }, // Concours d'Épouvantails
            { event_id: 14, start_time: "10:00:00", end_time: "11:00:00" }, // Démonstration de Moissonneuses
            { event_id: 15, start_time: "15:00:00", end_time: "16:00:00" }, // Initiation à la Conduite de Tracteur
            { event_id: 16, start_time: "17:30:00", end_time: "18:30:00" }  // Spectacle de Voltige Équestre
        ];

        for (const dates of eventDates) {
            await EventDate.findOrCreate({
                where: {
                    event_id: dates.event_id,
                    start_time: dates.start_time,
                    end_time: dates.end_time
                },
                defaults: dates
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
            await FAQ.findOrCreate({
                where: { question: faq.question },
                defaults: { category_id: faq.categoryId, answer: faq.answer }
            });
        }

        // Insérer un email dans la table newsletter pour tester
        await newsletter.findOrCreate({
            where: { email: "romainarnouxsecond@gmail.com" },
            defaults: { email: "romainarnouxsecond@gmail.com" }
        });


        // les iscription + quelque user

        const users = [
            {
                id: 9,
                firstName: 'Lucas',
                lastName: 'Martin',
                emailId: 'lucas.martin@example.com',
                password: 'motdepasse123',
                userTypeId: 1
            },
            {
                id: 10,
                firstName: 'Claire',
                lastName: 'Dubois',
                emailId: 'claire.dubois@example.com',
                password: 'motdepasse123',
                userTypeId: 1
            },
            {
                id: 11,
                firstName: 'Hugo',
                lastName: 'Lemoine',
                emailId: 'hugo.lemoine@example.com',
                password: 'motdepasse123',
                userTypeId: 1
            },
            {
                id: 12,
                firstName: 'Sophie',
                lastName: 'Garnier',
                emailId: 'sophie.garnier@example.com',
                password: 'motdepasse123',
                userTypeId: 1
            },
            {
                id: 13,
                firstName: 'Nathan',
                lastName: 'Bertrand',
                emailId: 'nathan.bertrand@example.com',
                password: 'motdepasse123',
                userTypeId: 1
            }, {
                id: 14, firstName: 'Julie', lastName: 'Moreau', emailId: 'julie.moreau@example.com',
                password: 'motdepasse123', userTypeId: 1
            },
            {
                id: 15, firstName: 'Antoine', lastName: 'Roux', emailId: 'antoine.roux@example.com',
                password: 'motdepasse123', userTypeId: 1
            },
            {
                id: 16, firstName: 'Camille', lastName: 'Faure', emailId: 'camille.faure@example.com',
                password: 'motdepasse123', userTypeId: 1
            },
            {
                id: 17, firstName: 'Bastien', lastName: 'Lemoine', emailId: 'bastien.lemoine@example.com',
                password: 'motdepasse123', userTypeId: 1
            },
            {
                id: 18, firstName: 'Marion', lastName: 'Perrot', emailId: 'marion.perrot@example.com',
                password: 'motdepasse123', userTypeId: 1
            },
            {
                id: 19, firstName: 'Lucas', lastName: 'Rey', emailId: 'lucas.rey@example.com',
                password: 'motdepasse123', userTypeId: 1
            },
            {
                id: 20, firstName: 'Manon', lastName: 'Charrier', emailId: 'manon.charrier@example.com',
                password: 'motdepasse123', userTypeId: 1
            },
            {
                id: 21, firstName: 'Théo', lastName: 'Marchand', emailId: 'theo.marchand@example.com',
                password: 'motdepasse123', userTypeId: 1
            },
            {
                id: 22, firstName: 'Élise', lastName: 'Maury', emailId: 'elise.maury@example.com',
                password: 'motdepasse123', userTypeId: 1
            },
            {
                id: 23, firstName: 'Adrien', lastName: 'Coste', emailId: 'adrien.coste@example.com',
                password: 'motdepasse123', userTypeId: 1
            }
        ];

        const defileurs = [
            {
                user_id: 9,
                tractor_brand: 'John Deere',
                tractor_model: 'X350',
                tractor_horsepower: 42,
                tractor_image: 'https://example.com/tractors/john_deere_x350.jpg',
                tractor_year: 2016,
                validate: true
            },
            {
                user_id: 10,
                tractor_brand: 'Case IH',
                tractor_model: 'Farmall 75C',
                tractor_horsepower: 75,
                tractor_image: 'https://example.com/tractors/case_farmall.jpg',
                tractor_year: 2019,
                validate: false
            },
            {
                user_id: 11,
                tractor_brand: 'Valtra',
                tractor_model: 'N174',
                tractor_horsepower: 174,
                tractor_image: 'https://example.com/tractors/valtra_n174.jpg',
                tractor_year: 2021,
                validate: true
            },
            {
                user_id: 12,
                tractor_brand: 'Renault',
                tractor_model: 'Ceres 95X',
                tractor_horsepower: 95,
                tractor_image: 'https://example.com/tractors/renault_ceres.jpg',
                tractor_year: 2001,
                validate: true
            },
            {
                user_id: 13,
                tractor_brand: 'Deutz-Fahr',
                tractor_model: 'Agrotron 620',
                tractor_horsepower: 160,
                tractor_image: 'https://example.com/tractors/deutz_agrotron.jpg',
                tractor_year: 2013,
                validate: false
            },
            { user_id: 14, tractor_brand: 'Fendt', tractor_model: '720 Vario', tractor_horsepower: 200, tractor_image: 'https://example.com/tractors/fendt_720.jpg', tractor_year: 2020, validate: true },
            { user_id: 15, tractor_brand: 'Kubota', tractor_model: 'M7-172', tractor_horsepower: 170, tractor_image: 'https://example.com/tractors/kubota_m7.jpg', tractor_year: 2018, validate: false },
            { user_id: 16, tractor_brand: 'Massey Ferguson', tractor_model: '5711S', tractor_horsepower: 110, tractor_image: 'https://example.com/tractors/massey_5711s.jpg', tractor_year: 2019, validate: true },
            { user_id: 17, tractor_brand: 'New Holland', tractor_model: 'T7.230', tractor_horsepower: 230, tractor_image: 'https://example.com/tractors/nh_t7.jpg', tractor_year: 2021, validate: true },
            { user_id: 18, tractor_brand: 'John Deere', tractor_model: '6120M', tractor_horsepower: 120, tractor_image: 'https://example.com/tractors/jd_6120m.jpg', tractor_year: 2017, validate: false },
            { user_id: 19, tractor_brand: 'Case IH', tractor_model: 'Maxxum 145', tractor_horsepower: 145, tractor_image: 'https://example.com/tractors/case_maxxum.jpg', tractor_year: 2022, validate: true },
            { user_id: 20, tractor_brand: 'Claas', tractor_model: 'Arion 460', tractor_horsepower: 140, tractor_image: 'https://example.com/tractors/claas_arion.jpg', tractor_year: 2015, validate: true },
            { user_id: 21, tractor_brand: 'Landini', tractor_model: '6C', tractor_horsepower: 114, tractor_image: 'https://example.com/tractors/landini_6c.jpg', tractor_year: 2013, validate: true },
            { user_id: 22, tractor_brand: 'Valtra', tractor_model: 'T234', tractor_horsepower: 250, tractor_image: 'https://example.com/tractors/valtra_t234.jpg', tractor_year: 2020, validate: true },
            { user_id: 23, tractor_brand: 'Renault', tractor_model: 'Ergos 100', tractor_horsepower: 100, tractor_image: 'https://example.com/tractors/renault_ergos.jpg', tractor_year: 2007, validate: false }
        ];


        const registrations = [
            { public_id: 9, event_date_id: 1 },
            { public_id: 10, event_date_id: 1 },
            { public_id: 11, event_date_id: 2 },
            { public_id: 12, event_date_id: 4 },
            { public_id: 13, event_date_id: 4 },
            { public_id: 14, event_date_id: 2 },
            { public_id: 15, event_date_id: 2 },
            { public_id: 16, event_date_id: 1 },
            { public_id: 17, event_date_id: 1 },
            { public_id: 18, event_date_id: 8 },
            { public_id: 19, event_date_id: 9 },
            { public_id: 20, event_date_id: 1 },
            { public_id: 21, event_date_id: 4 },
            { public_id: 22, event_date_id: 2 },
            { public_id: 23, event_date_id: 3 },
        ];
// Users
        for (const user of users) {
            await User.findOrCreate({
                where: { id: user.id },
                defaults: user
            });
        }

// Defileurs
        for (const defileur of defileurs) {
            await Defileur.findOrCreate({
                where: { user_id: defileur.user_id },
                defaults: defileur
            });
        }

// Inscriptions au défilé
        for (const registration of registrations) {
            await Registration.findOrCreate({
                where: {
                    public_id: registration.public_id,
                    event_date_id: registration.event_date_id
                },
                defaults: registration
            });
        }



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
