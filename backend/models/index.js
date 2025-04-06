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

const { User, UserType,EventType, Event, EventDate, Registration, Product, Emplacement, FAQ, FaqCategory, newsletter } = require('../models');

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
                title: 'Manager',
                description: 'I manage things',
                userTypeId: 3
            },
            {
                firstName: 'Bob',
                lastName: 'Smith',
                emailId: 'bob@example.com',
                password: 'securePass',
                title: 'Engineer',
                description: 'I build things',
                userTypeId: 3
            },
            {
                firstName: 'Charlie',
                lastName: 'Johnson',
                emailId: 'charlie@example.com',
                password: 'charliePass',
                title: 'Consultant',
                description: 'I provide advice',
                userTypeId: 2
            },
            {
                firstName: 'gege',
                lastName: 'gege',
                emailId: 'gege@example.com',
                password: 'charliePass',
                title: 'Consultant',
                description: 'bienvenue',
                userTypeId: 2
            },
            {
                firstName: 'patrik',
                lastName: 'gege',
                emailId: 'gege@example.com',
                password: 'charliePass',
                title: 'Consultant',
                description: 'bienvenue',
                userTypeId: 2
            },
            {
                firstName: 'brigite',
                lastName: 'gege',
                emailId: 'gege@example.com',
                password: 'charliePass',
                title: 'Consultant',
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
            { id: 13, lat: 47.191847753261214, lon: 6.509701907295282 },
            { id: 14, lat: 47.19237050106173, lon: 6.508623148075889 },
            { id: 15, lat: 47.19146173477216, lon: 6.505773303271907 },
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
                event_type_id: 4
            },
            {
                title: "Course de Tracteurs à Pédales",
                description: "Prends les commandes d’un tracteur à pédales et affronte tes amis dans une course palpitante !",
                image_path: "https://res.cloudinary.com/daafudcay/image/upload/v1743730477/course_tracteur_pedales_2_pwknv3.png",
                provider_id: 3,
                id_emplacement: null,
                event_type_id: 1
            },
            {
                title: "Restauration du Terroir",
                description: "Découvrez nos plats préparés avec des produits frais et locaux. Une vraie pause gourmande !",
                image_path: "restauration.jpg",
                provider_id: 4,
                id_emplacement: 2,
                event_type_id: 5
            },
            {
                title: "Marché des Agriculteurs",
                description: "Un marché avec les meilleurs produits locaux : fromages, miel, légumes frais et bien plus !",
                image_path: "https://res.cloudinary.com/daafudcay/image/upload/v1743732728/salon_agriculture_provence_2022_banniere_htfao0.jpg",
                provider_id: 5,
                id_emplacement: 3,
                event_type_id: 11
            },
            {
                title: "Concours du Meilleur Laboureur",
                description: "Venez admirer les meilleurs laboureurs en action dans ce concours impressionnant !",
                image_path: "concours_labour.jpg",
                provider_id: 6,
                id_emplacement: null,
                event_type_id: 3
            },
            {
                title: "Exposition de Tracteurs Anciens",
                description: "Une collection unique de tracteurs anciens restaurés avec soin par des passionnés.",
                image_path: "expo_anciens.jpg",
                provider_id: 2,
                id_emplacement: 4,
                event_type_id: 2
            },
            {
                title: "Concert ",
                description: "Un concert live avec des groupes country pour une ambiance festive et conviviale !",
                image_path: "concert_country.jpg",
                provider_id: 3,
                id_emplacement: 5,
                event_type_id: 6
            },
            {
                title: "Atelier Mécanique pour Enfants",
                description: "Les enfants découvrent les bases de la mécanique en démontant et remontant un mini-tracteur !",
                image_path: "atelier_mecanique.jpg",
                provider_id: 4,
                id_emplacement: 6,
                event_type_id: 8
            },
            {
                title: "Défi de Force des Tracteurs",
                description: "Quel tracteur est le plus puissant ? Assistez à ce défi impressionnant de force et de traction !",
                image_path: "defi_force.jpg",
                provider_id: 5,
                id_emplacement: null,
                event_type_id: 10
            },
            {
                title: "Animations pour Enfants",
                description: "Des jeux et animations pour amuser les plus jeunes toute la journée !",
                image_path: "https://res.cloudinary.com/daafudcay/image/upload/v1743732616/animation-enfant-1_gzhtdf.jpg",
                provider_id: 6,
                id_emplacement: 7,
                event_type_id: 8
            },
            {
                title: "Dégustation de Produits Locaux",
                description: "Savourez les meilleurs produits locaux : fromages, charcuteries, vins et bien plus encore !",
                image_path: "https://res.cloudinary.com/daafudcay/image/upload/v1743730456/restauration_g26c2j.jpg",
                provider_id: 2,
                id_emplacement: 8,
                event_type_id: 9
            },
            {
                title: "Balade en Tracteur",
                description: "Montez à bord d’un tracteur pour une balade à travers les champs et les paysages agricoles.",
                image_path: "balade_tracteur.jpg",
                provider_id: 3,
                id_emplacement: 9,
                event_type_id: 10
            },
            {
                title: "Concours d'Épouvantails",
                description: "Votez pour le plus original des épouvantails fabriqués par les habitants du village !",
                image_path: "concours_epouvantails.jpg",
                provider_id: 4,
                id_emplacement: 10,
                event_type_id: 3
            },
            {
                title: "Démonstration de Moissonneuses",
                description: "Assistez à une démonstration de moissonneuses en pleine action dans un champ de blé.",
                image_path: "demo_moissonneuse.jpg",
                provider_id: 5,
                id_emplacement: null,
                event_type_id: 11
            },
            {
                title: "Initiation à la Conduite de Tracteur",
                description: "Apprenez à conduire un vrai tracteur avec les conseils de professionnels !",
                image_path: "initiation_tracteur.jpg",
                provider_id: 6,
                id_emplacement: 11,
                event_type_id: 10
            },
            {
                title: "Spectacle de Voltige Équestre",
                description: "Un spectacle impressionnant alliant chevaux et acrobaties dans une ambiance western.",
                image_path: "voltige_equestre.jpg",
                provider_id: 2,
                id_emplacement: null,
                event_type_id: 7
            }
        ];

        for (const event of eventsData) {
            await Event.findOrCreate({
                where: { title: event.title },
                defaults: event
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
