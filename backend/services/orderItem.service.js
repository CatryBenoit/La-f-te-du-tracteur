const db = require('../models');

exports.createOrderItem = async (orderId, productId, quantity) => {
    try {
        const newOrderItem = await db.OrderItem.create({
            order_id: orderId,
            product_id: productId,
            quantity: quantity
        });
        return newOrderItem;
    } catch (err) {
        console.error('Error creating order item:', err);
        throw new Error('Failed to create order item');
    }
};

exports.getOrderItemById = async (id) => {
    try {
        const orderItem = await db.OrderItem.findByPk(id, {
            include: ['order', 'product']
        });
        return orderItem;
    } catch (err) {
        console.error('Error fetching order item:', err);
        throw new Error('Failed to fetch order item');
    }
};

exports.updateOrderItem = async (id, updateData) => {
    try {
        const [updatedRows] = await db.OrderItem.update(updateData, {
            where: { id }
        });

        if (updatedRows === 0) {
            throw new Error('Order item not found or no changes made');
        }

        return await this.getOrderItemById(id);
    } catch (err) {
        console.error('Error updating order item:', err);
        throw new Error('Failed to update order item');
    }
};

exports.deleteOrderItem = async (id) => {
    try {
        const deletedRows = await db.OrderItem.destroy({
            where: { id }
        });

        if (deletedRows === 0) {
            throw new Error('Order item not found');
        }

        return { success: true, message: 'Order item deleted successfully' };
    } catch (err) {
        console.error('Error deleting order item:', err);
        throw new Error('Failed to delete order item');
    }
};

exports.getOrderItemsByOrder = async (orderId) => {
    try {
        const orderItems = await db.OrderItem.findAll({
            where: {
                order_id: orderId
            },
            include: [
                {
                    model: db.Product,
                    as: 'product'
                },
                {
                    model: db.Order,
                    as: 'order',
                    where: {
                        status: 'pending'
                    },
                    attributes: [] // Ne pas retourner les champs de Order
                }
            ]
        });
        return orderItems;
    } catch (err) {
        console.error('Error fetching pending order items:', err);
        throw new Error('Failed to fetch pending order items');
    }
};
