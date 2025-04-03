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

exports.updateProduct = async (productId, productData) => {
    const { name, description, price, stock, type, provider_id, image_path } = productData;

    try {
        // 1. Vérifier si le produit existe
        const product = await Product.findByPk(productId);
        if (!product) {
            throw new Error('Product not found');
        }

        // 2. Mettre à jour les champs
        const updatedFields = {};
        if (name !== undefined) updatedFields.name = name;
        if (description !== undefined) updatedFields.description = description;
        if (price !== undefined) updatedFields.price = price;
        if (stock !== undefined) updatedFields.stock = stock;
        if (type !== undefined) updatedFields.type = type;
        if (provider_id !== undefined) updatedFields.provider_id = provider_id;
        if (image_path !== undefined) updatedFields.image_path = image_path;

        // 3. Appliquer la mise à jour
        await product.update(updatedFields);

        return product;
    } catch (err) {
        console.error('Error updating product:', err);
        throw new Error(err.message || 'Failed to update product');
    }
};


const { Product, ProductTranslation } = require('../models');
const translate = require('@vitalets/google-translate-api');

/**
 * Traduit un texte dans une langue cible.
 */
async function translateText(text, targetLang) {
    try {
        const result = await translate(text, { to: targetLang });
        return result.text;
    } catch (error) {
        console.error('Erreur lors de la traduction:', error);
        return text; // Retourne le texte d'origine en cas d'erreur
    }
}

/**
 * Crée un produit et ajoute une traduction en anglais.
 */
async function createProductWithTranslation(productData) {
    try {
        if (!productData.name || !productData.description) {
            throw new Error("Nom et description requis.");
        }

        const newProduct = await Product.create({
            price: productData.price,
            stock: productData.stock,
            type: productData.type,
            image_path: productData.image_path,
            provider_id: productData.provider_id,
            created_at: new Date()
        });

        console.log('Produit créé avec succès:', newProduct.id);

        await ProductTranslation.create({
            product_id: newProduct.id,
            language_id: 'fr',
            name: productData.name,,
            description: productData.description
        });

        // Traduction en anglais
        const translatedName = await translateText(productData.name, 'en');
        const translatedDescription = await translateText(productData.description, 'en');

        if (translatedName && translatedDescription) {
            await ProductTranslation.create({
                product_id: newProduct.id,
                language_id: 'en',
                name: translatedName,
                description: translatedDescription
            });

            console.log('Traduction anglaise ajoutée.');
        }

        return newProduct;
    } catch (error) {
        console.error('Erreur service produit:', error);
        throw error;
    }
}

module.exports = { createProductWithTranslation };
