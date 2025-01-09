let users = [{
    id: 1,
    login: "user1",
    name: "1",
    firstName: "user",
    password: "$2a$10$WkJFz5ZbSBUSwt5hK0fGYeAPqdGKTp2V3Hse/nAYe493bBfgNyfNy",
    mail: "user@1.com",
    session: "",
    role: "visiteur",
    planning: {
        "8": "fg", "9": "", "10": "", "11": "", "12": "", "13": "", "14": "", "15": "", "16": "", "17": "", "18": ""
    }
},
    {
        id: 2,
        login: "user2",
        name: "2",
        firstName: "user",
        password: "$2a$10$WkJFz5ZbSBUSwt5hK0fGYeAPqdGKTp2V3Hse/nAYe493bBfgNyfNy",
        mail: "user@2.com",
        session: "",
        role: "prestataire",
        planning: {
            "8": "", "9": "", "10": "", "11": "", "12": "", "13": "", "14": "", "15": "", "16": "", "17": "", "18": ""
        }
    },
    {
        id: 3,
        login: "user3",
        name: "3",
        firstName: "user",
        lastName: "user",
        email: "user@3.com",
        session: "",
        role: "admin",
        planning: {
            "8": "", "9": "", "10": "", "11": "", "12": "", "13": "", "14": "", "15": "", "16": "", "17": "", "18": ""
        }
    },
    {
        id: 4,
        name: "SnackExpress",
        login: "snackexpress",
        firstName: "Snack",
        mail: "contact@snackexpress.com",
        session: "",
        role: "prestataire",
        planning: {}
    },
    {
        id: 5,
        name: "KidsFun",
        login: "kidsfun",
        firstName: "Kids",
        mail: "info@kidsfun.com",
        session: "",
        role: "prestataire",
        planning: {}
    },
    {
        id: 6,
        name: "LocalFarm",
        login: "localfarm",
        firstName: "Farm",
        mail: "hello@localfarm.com",
        session: "",
        role: "prestataire",
        planning: {}
    },
    {
        id: 7,
        name: "TractorTours",
        login: "tractortours",
        firstName: "Tractor",
        mail: "support@tractortours.com",
        session: "",
        role: "prestataire",
        planning: {}
    }
];
let types_activite = [
    {
        "id": 1,
        "nom": "Restauration",
        "icone": "iconRestaration.png"
    },
    {
        "id": 2,
        "nom": "Animation",
        "icone": "Course.png"
    },
    {
        "id": 3,
        "nom": "Boutique",
        "icone": "Souvenir.png"
    },
    {
        "id": 4,
        "nom": "Tour",
        "icone": "tracteur.png"
    },
    {
        "id": 5,
        "nom": "activite Enfant",
        "icone": "activitéEnfant.png"
    },
    {
        "id": 6,
        "nom": "Nos agriculteur",
        "icone": "Agriculteur.png"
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
        "type_activite_id": 6,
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
        "coords": [47.19187021613386,6.509288795121773],
        "activite_id": null
    },
    {
        "id": 7,
        "coords": [47.19184566126106,6.509093553486034],
        "activite_id": null
    },
    {
        "id": 8,
        "coords": [47.19167971749127,6.5089711632069225],
        "activite_id": null
    }
];

export {
    users,types_activite, activites, emplacements
}


