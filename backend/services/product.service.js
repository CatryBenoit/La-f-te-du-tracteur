const db = require('../config/db.config');
const {User} = require("../models");
const {Product}= require("../models")

exports.addProduct = async (productData) => {
    const { name, description, price, stock, type, provider_id, image_path } = productData;

    try {
        // Utiliser Sequelize pour créer un nouveau produit
        const newProduct = await Product.create({
            name: name,
            description: description,
            price: price,
            stock: stock,
            type: type,
            provider_id: provider_id,
            image_path: image_path
        });
        console.log(newProduct)
        return newProduct;
    } catch (err) {
        console.error('Error adding product:', err);
        throw new Error('Failed to add product');
    }
};

exports.getProductsByType = async (type) => {
    try {
        // Utiliser Sequelize pour récupérer tous les produits d'un type spécifique
        const products = await Product.findAll({
            where: {
                type: type // Filtre par type
            }
        });

        // Retourner les produits trouvés
        return products;
    } catch (err) {
        // Gérer les erreurs
        console.error('Error fetching products by type:', err);
        throw new Error('Failed to fetch products by type');
    }
};

exports.deleteProduct = async (id) => {
    if (!id || isNaN(id)) {
        throw new Error('Invalid product ID');
    }

    try {
        console.log("id : "+id)
        let deleted = await Product.destroy({
            where: { id: id }
        });

        if (!deleted) {
            return null;
        }

        return { message: 'Product deleted successfully' };
    } catch (err) {
        throw new Error(err.message);
    }
};

exports.getProductsByProviderId = async (providerId) => {
    try {
        const products = await Product.findAll({
            where: { provider_id: providerId }
        });

        if (products.length === 0) {
            return null; // Aucun produit trouvé
        }

        return products;
    } catch (err) {
        console.error('Erreur dans productService.getProductsByProviderId :', err);
        throw new Error('Erreur lors de la récupération des produits');
    }
}