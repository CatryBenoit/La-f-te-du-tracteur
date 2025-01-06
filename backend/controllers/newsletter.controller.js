const { sendNewsletterEmails } = require("../services/newsletter.service");

exports.subscribeToNewsletter = async (req, res) => {
    const { email } = req.body;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ success: false, message: "Adresse email invalide." });
    }

    try {
        await sendNewsletterEmails(email);

        res.status(200).json({
            success: true,
            message: "Abonnement réussi et e-mails envoyés.",
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Erreur lors de l'envoi des e-mails." });
    }
};
