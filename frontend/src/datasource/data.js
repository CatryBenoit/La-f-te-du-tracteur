let users = [{
    "id": 1,
    "name": "1",
    "login": "user1",
    "password": "$2a$10$WkJFz5ZbSBUSwt5hK0fGYeAPqdGKTp2V3Hse/nAYe493bBfgNyfNy",
    "email": "user@1.com",
    "session": "",
    "user_type": "0",
}, {
    "id": 2,
    "login": "user2",
    "name": "2",
    "firstName": "user",
    "password": "$2a$10$WkJFz5ZbSBUSwt5hK0fGYeAPqdGKTp2V3Hse/nAYe493bBfgNyfNy",
    "email": "user@2.com",
    "session": "",
    "user_type": "1",
    "title": "Course de tracteur à pédales",
    "description": "Des courses de tracteur de pédales pour vos enfants tout les ans depuis 20 ans !",
}, {
    "id": 3,
    "name": "3",
    "login": "user3",
    "firstName": "user",
    "lastName": "user",
    "email": "user@3.com",
    "session": "",
    "user_type": "2",
},{
    "id": 4,
    "login": "user4",
    "name": "2",
    "firstName": "jean",
    "password": "$2a$10$WkJFz5ZbSBUSwt5hK0fGYeAPqdGKTp2V3Hse/nAYe493bBfgNyfNy",
    "email": "user@2.com",
    "session": "",
    "user_type": "1",
    "title": "Course de tracteur à pédales",
    "description": "Des courses de tracteur de pédales pour vos enfants tout les ans depuis 20 ans !",
},
    {
        "id": 5,
        "login": "user5",
        "name": "2",
        "firstName": "patrik",
        "password": "$2a$10$WkJFz5ZbSBUSwt5hK0fGYeAPqdGKTp2V3Hse/nAYe493bBfgNyfNy",
        "email": "user@2.com",
        "session": "",
        "user_type": "1",
        "title": "Course de tracteur à pédales",
        "description": "Des courses de tracteur de pédales pour vos enfants tout les ans depuis 20 ans !",
    }]
let planning = [
    {
        "id": 1,
        "title": "course de tracteur à pédales",
        "description": "Une course de tracteurs pour les plus petits!",
        "start": "2021-10-01T08:00:00",
        "end": "2021-10-01T09:00:00",
        "user_id": 1
    },
    {
        "id": 2,
        "title": "Remise des médailles pour les vainqueurs",
        "description": "Venez assister au couronnement des jeunes champions",
        "start": "2021-10-01T08:00:00",
        "end": "2021-10-01T09:00:00",
        "user_id": 1
    }
]

let event = [
    {
        "id": 1,
        "title": "course de tracteur à pédales",
        "description": "Une course de tracteurs pour les plus petits!",
        "provider_id": 2,
    },
    {
        "id": 2,
        "title": "Remise des médailles pour les vainqueurs",
        "description": "Venez assister au couronnement des jeunes champions",
        "provider_id": 2,
    }
]

let event_schedules = [
    {
        "id": 1,
        "start_time": "2021-10-01T08:00:00",
        "end_time": "2021-10-01T09:00:00",
        "event_id": 1,
    },
    {
        "id": 2,
        "start_time": "2021-10-01T08:00:00",
        "end_time": "2021-10-01T09:00:00",
        "event_id": 1,
    },
    {
        "id": 3,
        "start_time": "2021-10-01T08:00:00",
        "end_time": "2021-10-01T09:00:00",
        "event_id": 2,
    }
]
let types_activite = [
    {
        id: 1,
        nom: "Restauration",
        icone: "iconRestaration.png",
        description: "Savourez une variété de plats délicieux et des spécialités locales.",
        image: "/restauration.jpg",
        texteBouton: "commander",
        path: "/Activites/repas"
    },
    {
        id: 2,
        nom: "Animation",
        icone: "Course.png",
        description: "Participez à des activités interactives et des jeux amusants pour tous les âges.",
        image:"/course_tracteur_pedales_2.png",
        texteBouton: "s'inscrire",
        path: "/Activites/course-tracteur"
    },
    {
        id: 3,
        nom: "Boutique",
        icone: "Souvenir.png",
        description: "Découvrez une sélection de souvenirs uniques et de produits locaux.",
        image: "/boutique.jpeg",
        texteBouton: "Voir",
        path: "/Boutique"
    },
    {
        id: 4,
        nom: "Tour",
        icone: "tracteur.png",
        description: "Profitez d'une promenade inoubliable en tracteur dans un cadre pittoresque.",
        image:"/image_presentation.jpg",
        texteBouton: "S'inscrire",
        path: "/Boutique"
    }
];
let activites =[
    {
        "id": 1,
        "nomActivite": "Buvette",
        "description": "Envie d’une pause ? La buvette vous accueille avec des snacks délicieux et des boissons pour petits et grands. Faites le plein d’énergie !",
        "imageUrl": "iconRestaration.png",
        "imagePopup": "buvette.jpg",
        "type_activite_id": 1,
        "prestataire_id": 1
    },
    {
        "id": 2,
        "nomActivite": "Cours tracteur à pédale",
        "description": "Prends les commandes d’un tracteur à pédales ! Une activité amusante où chaque enfant devient un petit pilote prêt à relever le défi d’une course palpitante.",
        "imageUrl": "Course.png",
        "imagePopup": "course_tracteur_pedales_2.png",
        "type_activite_id": 2,
        "prestataire_id": 2
    },
    {
        "id": 3,
        "nomActivite": "Restauration",
        "description": "Savourez le terroir ! Découvrez nos plats préparés avec des produits frais et de saison, directement issus des agriculteurs locaux. Une pause gourmande et authentique vous attend !",
        "imageUrl": "iconRestaration.png",
        "imagePopup": "restauration.jpg",
        "type_activite_id": 1,
        "prestataire_id": 3
    },
    {
        "id": 4,
        "nomActivite": "Boutique",
        "description": "Un souvenir de la Fête du Tracteur ! Découvrez notre boutique avec une sélection d’articles uniques : jouets, vêtements, et accessoires sur le thème du tracteur.",
        "imageUrl": "Souvenir.png",
        "imagePopup": "boutique.jpeg",
        "type_activite_id": 3,
        "prestataire_id": 3
    },
    {
        "id": 5,
        "nomActivite": "Tours de tracteur",
        "description": "Explorez la campagne en tracteur ! Profitez d’un tour en tracteur pour une escapade tranquille et pittoresque, idéale pour toute la famille.",
        "imageUrl": "tracteur.jpg",
        "imagePopup": "tourTrateur.jpeg",
        "type_activite_id": 4,
        "prestataire_id": 4
    },
    {
        "id": 6,
        "nomActivite": "Chez Gégé",
        "description": "Un souvenir de la Fête du Tracteur ! Découvrez notre boutique avec une sélection d’articles uniques : jouets, vêtements, et accessoires sur le thème du tracteur.",
        "imageUrl": "Souvenir.png",
        "imagePopup": "boutique.jpeg",
        "type_activite_id": 3,
        "prestataire_id": 3
    }
];

let emplacements =[
    {
        "id": 1,
        "coords": [47.19231462111028, 6.510297778716847],
        "activite_id": 1
    },
    {
        "id": 2,
        "coords": [47.19219394617009, 6.510189482064481],
        "activite_id": 2
    },
    {
        "id": 3,
        "coords": [47.19205554542494, 6.510353673763238],
        "activite_id": 3
    },
    {
        "id": 4,
        "coords": [47.192006721344924, 6.5101650279816825],
        "activite_id": 4
    },
    {
        "id": 5,
        "coords": [47.191847753261214, 6.509701907295282],
        "activite_id": 5
    },
    {
        "id": 6,
        "coords": [47.19237050106173, 6.508623148075889],
        "activite_id": null
    },
    {
        "id": 7,
        "coords": [47.19146173477216, 6.505773303271907],
        "activite_id": null
    },
    {
        "id": 8,
        "coords": [47.191636029645274, 6.50806373409583],
        "activite_id": null
    }
];
const repas = [
    {
        id: 1,
        name: "Burger du fermier",
        description: "Un burger savoureux préparé avec des produits locaux, servi avec des frites croustillantes.",
        price: 12.50,
        image: "/images_repas/Burger.jpg",
        prestataire_id: 3
    },
    {
        id: 2,
        name: "Salade campagnarde",
        description: "Une salade fraîche avec des légumes de saison, du fromage de chèvre et des noix.",
        price: 9.00,
        image: "/images_repas/salade.png",
        prestataire_id: 3
    },
    {
        id: 3,
        name: "Tractor Grill",
        description: "Une généreuse assiette de viande grillée (steak, saucisse, poulet), accompagnée de pommes de terre sautées.",
        price: 15.00,
        image: "/images_repas/gril.jpg",
        prestataire_id: 3
    },
    {
        id: 4,
        name: "Assiette végétarienne",
        description: "Un plat équilibré avec des légumes rôtis, du riz basmati et une sauce aux herbes.",
        price: 10.50,
        image: "/images_repas/vegan.jpg",
        prestataire_id: 3
    },
    {
        id: 5,
        name: "Dessert gourmand",
        description: "Un trio de desserts : tarte aux pommes, mousse au chocolat et panna cotta à la vanille.",
        price: 6.50,
        image: "/images_repas/tarte_pomme.jpeg",
        prestataire_id: 3
    },
    {
        id: 6,
        name: "Boisson artisanale",
        description: "Un choix de boissons artisanales : cidre local, bière de la ferme ou jus de pommes frais.",
        price: 4.00,
        image: "/images_repas/biere.jpeg",
        prestataire_id: 1
    }
];

let inscriptionsDefiler = [
    {
        id:1,
        firstName: 'Gerare',
        lastName: 'Lefermier',
        email: 'GerareBagarre@gmail.com',
        tractorBrand: 'Casio',
        tractorModel: 'f123',
        tractorHorsepower:'10',
        tractorImage: null,
    },
    {
        id:2,
        firstName: 'Edouard',
        lastName: 'Lerenard',
        email: 'MalinxLeLinx@gmail.com',
        tractorBrand: 'BMW',
        tractorModel: 'f123',
        tractorHorsepower:'800',
        tractorImage: null,
    }
];

export {
    users,types_activite, activites, emplacements, event_schedules, event, planning,repas,inscriptionsDefiler
}


