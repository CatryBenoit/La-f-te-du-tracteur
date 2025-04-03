// order.service.js
const { Order } = require('../models');
const db = require('../models');

exports.createOrder = async (userId) => {
    try {
        const newOrder = await Order.create({
            Users_id: userId
        });
        return newOrder;
    } catch (err) {
        console.error('Error creating order:', err);
        throw new Error('Failed to create order');
    }
};

exports.getOrderById = async (orderId) => {
    try {
        const order = await Order.findByPk(orderId, {
            include: ['user', 'orderItems']
        });
        return order;
    } catch (err) {
        console.error('Error fetching order:', err);
        throw new Error('Failed to fetch order');
    }
};

exports.getUserOrders = async (userId) => {
    try {
        const orders = await Order.findAll({
            where: { Users_id: userId },
            include: ['orderItems']
        });
        return orders;
    } catch (err) {
        console.error('Error fetching user orders:', err);
        throw new Error('Failed to fetch user orders');
    }
};

exports.updateOrder = async (orderId, updateData) => {
    try {
        const [updatedRows] = await Order.update(updateData, {
            where: { id: orderId }
        });

        if (updatedRows === 0) {
            throw new Error('Order not found or no changes made');
        }

        return await this.getOrderById(orderId);
    } catch (err) {
        console.error('Error updating order:', err);
        throw new Error('Failed to update order');
    }
};

exports.deleteOrder = async (orderId) => {
    try {
        const deletedRows = await Order.destroy({
            where: { id: orderId }
        });

        if (deletedRows === 0) {
            throw new Error('Order not found');
        }

        return { success: true, message: 'Order deleted successfully' };
    } catch (err) {
        console.error('Error deleting order:', err);
        throw new Error('Failed to delete order');
    }
};
exports.validateOrder = async (orderId) => {
    const transaction = await db.sequelize.transaction();

    try {
        // 1. Vérifier que la commande existe et est en statut 'pending'
        const order = await db.Order.findOne({
            where: { id: orderId, status: 'pending' },
            include: ['orderItems'],
            transaction
        });

        if (!order) {
            throw new Error('Order not found or already processed');
        }

        // 2. Vérifier le stock pour chaque article
        for (const item of order.orderItems) {
            const product = await db.Product.findByPk(item.product_id, { transaction });

            if (!product) {
                throw new Error(`Product ${item.product_id} not found`);
            }

            if (product.stock < item.quantity) {
                throw new Error(`Insufficient stock for product ${product.id}`);
            }
        }

        // 3. Mettre à jour les stocks
        for (const item of order.orderItems) {
            await db.Product.decrement('stock', {
                by: item.quantity,
                where: { id: item.product_id },
                transaction
            });
        }

        // 4. Marquer la commande comme validée
        await order.update({ status: 'validated' }, { transaction });

        await transaction.commit();
        return order;
    } catch (error) {
        await transaction.rollback();
        console.error('Error validating order:', error);
        throw new Error('Order validation failed: ' + error.message);
    }
};