const fs = require('fs');
const path = require('path');

exports.handleInscription = (req, res) => {
    const { firstName, lastName, email, tractorModel } = req.body;
    const tractorImage = req.body.tractorImage || null; // Placeholder pour une gestion d'image future

    // Validation simple
    if (!firstName || !lastName || !email || !tractorModel) {
        return res.status(400).json({ error: 'Tous les champs requis ne sont pas remplis.' });
    }

    // Préparation des données
    const data = {
        firstName,
        lastName,
        email,
        tractorModel,
        tractorImage,
        submittedAt: new Date(),
    };

    // Sauvegarde des données dans un fichier JSON (simple pour démarrer)
    const filePath = path.join(__dirname, '../datasource/submissions.json');
    fs.readFile(filePath, 'utf8', (err, fileData) => {
        if (err && err.code !== 'ENOENT') {
            console.error(err);
            return res.status(500).json({ error: 'Erreur serveur lors de la lecture du fichier.' });
        }

        const submissions = fileData ? JSON.parse(fileData) : [];
        submissions.push(data);

        fs.writeFile(filePath, JSON.stringify(submissions, null, 2), (writeErr) => {
            if (writeErr) {
                console.error(writeErr);
                return res.status(500).json({ error: 'Erreur serveur lors de la sauvegarde.' });
            }

            res.status(200).json({ message: 'Inscription enregistrée avec succès !' });
        });
    });
};
