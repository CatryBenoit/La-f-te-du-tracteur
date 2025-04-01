const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "fetedutracteur@gmail.com",
        pass: "dhob nteh xufl cwoh", // mot de passe application
    },
});

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

exports.sendNewsletterEmails = async (email) => {
    const unsubscribeLink = `http://localhost:3000/api/newsletter/unsubscribe?email=${encodeURIComponent(email)}`;

    const messages = [
        {
            from: '"La Fête du Tracteur" <fetedutracteur@gmail.com>',
            to: email,
            subject: "Merci pour votre inscription !",
            html: `
                <p>Merci de vous être abonné à notre newsletter !</p>
                <hr>
                <p style="font-size: 0.9em;">
                    <a href="${unsubscribeLink}">Se désabonner</a>
                </p>
            `
        },
        {
            from: '"La Fête du Tracteur" <fetedutracteur@gmail.com>',
            to: email,
            subject: "Les infos à ne pas manquer",
            html: `
                <p>Découvrez les dernières nouvelles concernant la fête du tracteur !</p>
                <hr>
                <p style="font-size: 0.9em;">
                    <a href="${unsubscribeLink}">Se désabonner</a>
                </p>
            `
        }
    ];

    for (const message of messages) {
        await transporter.sendMail(message);
        await delay(15000); // pause de 15 secondes
    }
};

exports.sendCustomNewsletterEmails = async (emails, subject, html) => {
    for (const email of emails) {
        try {
            const unsubscribeLink = `http://localhost:3000/api/newsletter/unsubscribe?email=${encodeURIComponent(email)}`;
            const htmlWithUnsub = `
                ${html}
                <hr>
                <p style="font-size: 0.9em;">
                    <a href="${unsubscribeLink}">Se désabonner</a>
                </p>
            `;

            await transporter.sendMail({
                from: '"Fête du Tracteur" <fetedutracteur@gmail.com>',
                to: email,
                subject,
                html: htmlWithUnsub
            });

            console.log("envoyé à", email);
        } catch (err) {
            console.error("Erreur pour", email, ":", err);
        }
    }
};
