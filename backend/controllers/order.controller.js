// order.controller.js

const orderService = require('../services/order.service');

exports.createOrder = async (req, res) => {
    // Récupérer l'ID de l'utilisateur depuis le corps de la requête
    const { userId } = req.body;

    // Vérifier si l'ID utilisateur est fourni
    if (!userId) {
        return res.status(400).json({
            error: 'Missing required parameter: userId.',
        });
    }

    try {
        // Appeler la méthode du service pour créer une commande
        const newOrder = await orderService.createOrder(userId);

        // Retourner la nouvelle commande créée
        res.status(201).json({
            error: 0,
            data: newOrder
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getOrderById = async (req, res) => {
    // Récupérer l'ID de la commande depuis les paramètres de la requête
    const { orderId } = req.params;

    // Vérifier si l'ID de la commande est fourni
    if (!orderId) {
        return res.status(400).json({
            error: 'Missing required parameter: orderId.',
        });
    }

    try {
        // Appeler la méthode du service pour obtenir la commande
        const order = await orderService.getOrderById(orderId);

        // Vérifier si la commande existe
        if (!order) {
            return res.status(404).json({ error: 'Order not found.' });
        }

        // Retourner la commande trouvée
        res.status(200).json({
            error: 0,
            data: order
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getUserOrders = async (req, res) => {
    // Récupérer l'ID de l'utilisateur depuis les paramètres de la requête
    const { userId } = req.params;

    // Vérifier si l'ID utilisateur est fourni
    if (!userId) {
        return res.status(400).json({
            error: 'Missing required parameter: userId.',
        });
    }

    try {
        // Appeler la méthode du service pour obtenir les commandes de l'utilisateur
        const orders = await orderService.getUserOrders(userId);

        // Vérifier s'il y a des commandes
        if (orders.length === 0) {
            return res.status(404).json({ error: 'No orders found for this user.' });
        }

        // Retourner les commandes trouvées
        res.status(200).json({
            error: 0,
            data: orders
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.addItemToOrder = async (req, res) => {
    // Récupérer les données depuis le corps de la requête
    const { orderId, productId, quantity } = req.body;

    // Vérifier si tous les paramètres requis sont fournis
    if (!orderId || !productId || !quantity) {
        return res.status(400).json({
            error: 'Missing required parameters: orderId, productId or quantity.',
        });
    }

    try {
        // Appeler la méthode du service pour ajouter un article à la commande
        const orderItem = await orderService.addItemToOrder(orderId, productId, quantity);

        // Retourner l'article ajouté
        res.status(201).json({
            error: 0,
            data: orderItem
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteOrder = async (req, res) => {
    // Récupérer l'ID de la commande depuis les paramètres de la requête
    const { orderId } = req.params;

    // Vérifier si l'ID de la commande est fourni
    if (!orderId) {
        return res.status(400).json({
            error: 'Missing required parameter: orderId.',
        });
    }

    try {
        // Appeler la méthode du service pour supprimer la commande
        const result = await orderService.deleteOrder(orderId);

        // Retourner le résultat
        res.status(200).json({
            error: 0,
            data: result
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// controllers/order.controller.js
exports.validateOrder = async (req, res) => {
    const { orderId } = req.params;

    try {
        const validatedOrder = await orderService.validateOrder(orderId);
        res.status(200).json({
            error: 0,
            data: validatedOrder
        });
    } catch (error) {
        res.status(400).json({
            error: 1,
            message: error.message
        });
    }
};