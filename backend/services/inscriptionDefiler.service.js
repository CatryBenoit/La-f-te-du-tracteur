const db = require('../config/db.config');
const { Defileur } = require('../models');

exports.addDefileur = async (defileurData) => {
    const { user_id, tractor_brand, tractor_model, tractor_horsepower, tractor_image, tractor_year } = defileurData;

    try {
        // Utiliser Sequelize pour créer un nouveau "defileur"
        const newDefileur = await Defileur.create({
            user_id: user_id,
            tractor_brand: tractor_brand,
            tractor_model: tractor_model,
            tractor_horsepower: tractor_horsepower,
            tractor_image: tractor_image,
            tractor_year: tractor_year // Ajout du champ pour l'année du tracteur
        });

        return newDefileur;
    } catch (err) {
        console.error('Error adding defileur:', err);
        throw new Error('Failed to add defileur');
    }
};

exports.getDefileursByTractorBrand = async (tractorBrand) => {
    try {
        // Utiliser Sequelize pour récupérer tous les "defileurs" d'une marque de tracteur spécifique
        const defileurs = await Defileur.findAll({
            where: {
                tractor_brand: tractorBrand // Filtrer par marque de tracteur
            }
        });

        return defileurs;
    } catch (err) {
        console.error('Error fetching defileurs by tractor brand:', err);
        throw new Error('Failed to fetch defileurs by tractor brand');
    }
};

exports.getDefileursByUserId = async (userId) => {
    try {
        // Utiliser Sequelize pour récupérer tous les "defileurs" associés à un utilisateur
        const defileurs = await Defileur.findAll({
            where: {
                user_id: userId // Filtrer par ID d'utilisateur
            }
        });

        if (defileurs.length === 0) {
            return null; // Aucun "defileur" trouvé
        }

        return defileurs;
    } catch (err) {
        console.error('Error fetching defileurs by user ID:', err);
        throw new Error('Failed to fetch defileurs by user ID');
    }
};

exports.deleteDefileur = async (id) => {
    if (!id || isNaN(id)) {
        throw new Error('Invalid defileur ID');
    }

    try {
        console.log("id : " + id);
        let deleted = await Defileur.destroy({
            where: { id: id }
        });

        if (!deleted) {
            return null; // Aucun "defileur" trouvé à supprimer
        }

        return { message: 'Defileur deleted successfully' };
    } catch (err) {
        console.error('Error deleting defileur:', err);
        throw new Error('Failed to delete defileur');
    }
};

// Nouvelle fonction pour mettre à jour "validate" à true
exports.updateValidate = async (id) => {
    if (!id || isNaN(id)) {
        throw new Error('Invalid defileur ID');
    }

    try {
        // Chercher le "defileur" par ID
        const defileur = await Defileur.findByPk(id);

        if (!defileur) {
            return null; // Aucun "defileur" trouvé
        }

        // Mise à jour du champ "validate" à true
        defileur.validate = true;

        // Sauvegarder les modifications
        await defileur.save();

        return defileur; // Retourner l'objet mis à jour
    } catch (err) {
        console.error('Error updating validate field for defileur:', err);
        throw new Error('Failed to update validate field');
    }
};
