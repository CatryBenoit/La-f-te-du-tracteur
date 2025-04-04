const defileurService = require('../services/inscriptionDefiler.service');
const cloudinary = require("../config/cloudinary");
const { Defileur } = require('../models');

exports.addDefileur = async (req, res) => {
    let tractor_image = null;

    // Si une image est envoyée, on l'upload sur Cloudinary
    if (req.file) {
        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                { folder: "defileurs" },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            ).end(req.file.buffer);
        });

        tractor_image = result.secure_url;
        console.log("Image path: " + tractor_image);
    }

    // Récupérer les données du "defileur" depuis le corps de la requête
    const { user_id, tractor_brand, tractor_model, tractor_horsepower, tractor_year } = req.body;

    // Validation des champs requis
    if (!user_id || !tractor_brand || !tractor_model || !tractor_horsepower || !tractor_year) {
        return res.status(400).json({
            error: 'Missing required fields: user_id, tractor_brand, tractor_model, tractor_horsepower, tractor_year.',
        });
    }

    // Créer un objet avec les données du "defileur" et l'URL de l'image
    const defileurData = { ...req.body, tractor_image };

    try {
        // Appeler le service pour ajouter un "defileur"
        const result = await defileurService.addDefileur(defileurData);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getAllDefileurs = async (req, res) => {
    try {
        // Récupérer tous les enregistrements de la table 'defileur'
        const defileurs = await Defileur.findAll();

        if (defileurs.length === 0) {
            return res.status(404).json({ error: 'No defileurs found.' });
        }

        // Retourner tous les defileurs
        res.status(200).json({
            error: 0,
            data: defileurs
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getDefileursByTractorBrand = async (req, res) => {
    const { tractorBrand } = req.params;

    if (!tractorBrand) {
        return res.status(400).json({
            error: 'Missing required parameter: tractorBrand.',
        });
    }

    try {
        // Appeler la méthode du service pour obtenir les "defileurs" par marque de tracteur
        const defileurs = await defileurService.getDefileursByTractorBrand(tractorBrand);

        // Vérifier s'il y a des "defileurs" pour cette marque de tracteur
        if (defileurs.length === 0) {
            return res.status(404).json({ error: 'No defileurs found for this tractor brand.' });
        }

        // Retourner les "defileurs" trouvés
        res.status(200).json({
            error: 0,
            data: defileurs
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getDefileursByUserId = async (req, res) => {
    const { userId } = req.params;

    if (!userId) {
        return res.status(400).json({
            error: 'Missing required parameter: userId.',
        });
    }

    try {
        // Appeler la méthode du service pour obtenir les "defileurs" par ID utilisateur
        const defileurs = await defileurService.getDefileursByUserId(userId);

        if (!defileurs) {
            return res.status(404).json({ error: 'No defileurs found for this user.' });
        }

        res.status(200).json({
            error: 0,
            data: defileurs
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.checkUserRegistration = async (req, res) => {
    const { userId } = req.params;

    try {
        // Rechercher si le user_id existe dans la table 'defileur'
        const existingRegistration = await defileurService.getDefileurByUserId(userId);

        if (existingRegistration) {
            // Si l'utilisateur est déjà inscrit, renvoyer une erreur
            return res.status(200).json({ error: 0, message: "Utilisateur déjà inscrit" });
        }

        // Si l'utilisateur n'est pas inscrit
        return res.status(200).json({ error: 1, message: "Utilisateur non inscrit" });
    } catch (error) {
        console.error("Erreur dans la vérification de l'inscription :", error);
        return res.status(500).json({ error: 1, message: "Erreur interne du serveur" });
    }
};

// Nouvelle fonction pour mettre à jour "validate" à true
exports.updateValidate = async (req, res) => {
    const { id } = req.params;

    try {
        // Chercher le defileur par ID
        const defileur = await Defileur.findByPk(id);

        if (!defileur) {
            return res.status(404).json({ message: 'Defileur non trouvé' });
        }

        // Mise à jour du champ "validate" à true
        defileur.validate = true;

        // Sauvegarder les modifications
        await defileur.save();

        // Retourner l'objet mis à jour
        res.status(200).json(defileur);
    } catch (error) {
        console.error("Erreur lors de la mise à jour de l'inscription :", error);
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.deleteDefileur = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await defileurService.deleteDefileur(id);

        if (!result) {
            return res.status(404).json({ message: 'Defileur not found' });
        }

        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
