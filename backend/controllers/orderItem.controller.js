const orderItemService = require('../services/orderItem.service');

exports.createOrderItem = async (req, res) => {
    const { orderId, productId, quantity } = req.body;

    if (!orderId || !productId || !quantity) {
        return res.status(400).json({
            error: 'Missing required parameters: orderId, productId or quantity'
        });
    }

    try {
        const newOrderItem = await orderItemService.createOrderItem(orderId, productId, quantity);
        res.status(201).json({
            error: 0,
            data: newOrderItem
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getOrderItem = async (req, res) => {
    const { id } = req.params;

    try {
        const orderItem = await orderItemService.getOrderItemById(id);

        if (!orderItem) {
            return res.status(404).json({ error: 'Order item not found' });
        }

        res.status(200).json({
            error: 0,
            data: orderItem
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateOrderItem = async (req, res) => {
    const { id } = req.params;
    const updateData = req.body;

    try {
        const updatedOrderItem = await orderItemService.updateOrderItem(id, updateData);
        res.status(200).json({
            error: 0,
            data: updatedOrderItem
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteOrderItem = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await orderItemService.deleteOrderItem(id);
        res.status(200).json({
            error: 0,
            data: result
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getOrderItemsByOrder = async (req, res) => {
    const { orderId } = req.params;

    try {
        const orderItems = await orderItemService.getOrderItemsByOrder(orderId);
        res.status(200).json({
            error: 0,
            data: orderItems
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};