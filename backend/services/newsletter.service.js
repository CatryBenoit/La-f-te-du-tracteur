const nodemailer = require("nodemailer");

// Configuration de Nodemailer avec Gmail
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "romainarnoux70@gmail.com", // Remplace par ton e-mail Gmail
        pass: "vzvj iwyr pkek turb", // Utilise un mot de passe spécifique à l'application (voir instructions ci-dessous)
    },
});

exports.sendNewsletterEmails = async (email) => {
    const messages = [
        {
            from: '"La Fête du Tracteur" <romainarnoux70@gmail.com>',
            to: email,
            subject: "Confirmation d'abonnement à la newsletter",
            text: "Merci de vous être abonné à notre newsletter !",
            html: "<p>Merci de vous être abonné à notre newsletter !</p>",
        },
        {
            from: '"La Fête du Tracteur" <romainarnoux70@gmail.com>',
            to: email,
            subject: "Dernières nouvelles sur la fête du tracteur",
            text: "Découvrez les dernières actualités : un concours photo sera organisé !",
            html: "<p>Découvrez les dernières actualités : un <strong>concours photo</strong> sera organisé !</p>",
        },
        {
            from: '"La Fête du Tracteur" <romainarnoux70@gmail.com>',
            to: email,
            subject: "Informations pratiques pour l'événement",
            text: "Préparez votre visite avec nos informations pratiques.",
            html: "<p>Préparez votre visite avec nos <strong>informations pratiques</strong>.</p>",
        },
    ];

    // Envoyer les e-mails
    for (const message of messages) {
        await transporter.sendMail(message);
    }
};
