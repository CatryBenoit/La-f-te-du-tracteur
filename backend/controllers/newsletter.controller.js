const { sendNewsletterEmails } = require("../services/newsletter.service");

exports.subscribeToNewsletter = async (req, res) => {
    const { email } = req.body;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ success: false, message: "Adresse email invalide." });
    }

    try {
        await db.newsletter.create({ email });

        sendNewsletterEmails(email).catch(console.error);

        res.status(200).json({
            success: true,
            message: "Abonnement réussi, e-mails en cours d'envoi.",
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Erreur lors de l'inscription." });
    }
};

const db = require("../models");
const { sendCustomNewsletterEmails } = require("../services/newsletter.service");

exports.sendCustomNewsletter = async (req, res) => {
    const { subject, html } = req.body;

    if (!subject || !html) {
        return res.status(400).json({ success: false, message: "Sujet ou contenu manquant." });
    }

    try {
        const users = await db.newsletter.findAll();
        const emails = users.map(u => u.email);
        await sendCustomNewsletterEmails(emails, subject, html);

        res.status(200).json({ success: true, message: "Newsletter envoyée à tous les abonnés." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Erreur lors de l'envoi." });
    }
};

exports.unsubscribeFromNewsletter = async (req, res) => {
    const { email } = req.query;

    if (!email) {
        return res.status(400).send("Aucune adresse email fournie.");
    }

    try {
        const deleted = await db.newsletter.destroy({ where: { email } });

        if (deleted) {
            res.send("Vous avez été désabonné de la newsletter.");
        } else {
            res.status(404).send("Adresse email introuvable.");
        }
    } catch (error) {
        console.error(error);
        res.status(500).send("Erreur lors du désabonnement.");
    }
};