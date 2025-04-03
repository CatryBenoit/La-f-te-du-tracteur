const productService = require('../services/product.service');
const cloudinary = require("../config/cloudinary");
exports.addProduct = async (req, res) => {
        let image_path = null;

        // Si une image est envoyée, on l'upload sur Cloudinary
        if (req.file) {
            const result = await new Promise((resolve, reject) => {
                cloudinary.uploader.upload_stream(
                    {folder: "products"},
                    (error, result) => {
                        if (error) reject(error);
                        else resolve(result);
                    }
                ).end(req.file.buffer);
            });

            image_path = result.secure_url;
            console.log("image path : "+image_path)
        }

    //const image_path = `/uploads/${req.file.filename}`;
    const { name, description, price, stock, type,provider_id } = req.body;
    if (!name || !description || !price || !stock || !type || !provider_id) {
        return res.status(400).json({
            error: 'Missing required fields: name, description, price, stock, type,provider_id.',
        });
    }
    const productData = { ...req.body, image_path };

    try {
        const result = await productService.addProduct(productData);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getProductsByType = async (req, res) => {
    // Récupérer le paramètre "type" depuis les paramètres de la requête (URL)
    const { type } = req.params;

    // Vérifier si le type est fourni et est valide (ici, on vérifie juste qu'il existe)
    if (!type) {
        return res.status(400).json({
            error: 'Missing required parameter: type.',
        });
    }

    try {
        // Appeler la méthode du service pour obtenir les produits par type
        const products = await productService.getProductsByType(type);

        // Vérifier s'il y a des produits de ce type
        if (products.length === 0) {
            return res.status(404).json({ error: 'No products found for this type.' });
        }

        // Retourner les produits trouvés
        res.status(200).json({
            error: 0,
            data: products
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await productService.deleteProduct(id);

        if (!result) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getProductsByProviderId = async (req, res) => {
    try {
        const providerId = req.params.providerId;

        const products = await productService.getProductsByProviderId(providerId);

        if (!products) {
            return res.status(404).json({ message: 'Aucun produit trouvé pour ce fournisseur.' });
        }

        res.status(200).json({
            error: 0,
            data: products
        });
    } catch (err) {
        console.error('Erreur dans productController.getProductsByProviderId :', err);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

exports.updateProduct = async (req, res) => {
    const productId = req.params.id; // ID du produit à modifier
    let image_path = undefined; // Undefined par défaut (pas de modification si absent)

    // 1. Gestion de l'image (si une nouvelle image est envoyée)
    if (req.file) {
        try {
            const result = await new Promise((resolve, reject) => {
                cloudinary.uploader.upload_stream(
                    { folder: "products" },
                    (error, result) => {
                        if (error) reject(error);
                        else resolve(result);
                    }
                ).end(req.file.buffer);
            });
            image_path = result.secure_url;
            console.log("New image path:", image_path);
        } catch (uploadError) {
            return res.status(500).json({ error: "Failed to upload image" });
        }
    }

    // 2. Récupération des données du corps de la requête
    const { name, description, price, stock, type, provider_id } = req.body;
    const updateData = {
        name,
        description,
        price,
        stock,
        type,
        provider_id,
        ...(image_path && { image_path }) // Ajoute image_path seulement si défini
    };

    // 3. Validation minimale (optionnelle, adaptez selon vos besoins)
    if (!productId) {
        return res.status(400).json({ error: "Product ID is required" });
    }

    // 4. Appel du service
    try {
        const updatedProduct = await productService.updateProduct(productId, updateData);
        res.status(200).json(updatedProduct);
    } catch (error) {
        console.error("Update error:", error);
        res.status(500).json({ error: error.message || "Failed to update product" });
    }
};

exports.updateProduct = async (req, res) => {
    const productId = req.params.id; // ID du produit à modifier
    let image_path = undefined; // Undefined par défaut (pas de modification si absent)

    // 1. Gestion de l'image (si une nouvelle image est envoyée)
    if (req.file) {
        try {
            const result = await new Promise((resolve, reject) => {
                cloudinary.uploader.upload_stream(
                    { folder: "products" },
                    (error, result) => {
                        if (error) reject(error);
                        else resolve(result);
                    }
                ).end(req.file.buffer);
            });
            image_path = result.secure_url;
            console.log("New image path:", image_path);
        } catch (uploadError) {
            return res.status(500).json({ error: "Failed to upload image" });
        }
    }

    // 2. Récupération des données du corps de la requête
    const { name, description, price, stock, type, provider_id } = req.body;
    const updateData = {
        name,
        description,
        price,
        stock,
        type,
        provider_id,
        ...(image_path && { image_path }) // Ajoute image_path seulement si défini
    };

    // 3. Validation minimale (optionnelle, adaptez selon vos besoins)
    if (!productId) {
        return res.status(400).json({ error: "Product ID is required" });
    }

    // 4. Appel du service
    try {
        const updatedProduct = await productService.updateProduct(productId, updateData);
        res.status(200).json(updatedProduct);
    } catch (error) {
        console.error("Update error:", error);
        res.status(500).json({ error: error.message || "Failed to update product" });
    }
};




module.exports = { createProduct };
