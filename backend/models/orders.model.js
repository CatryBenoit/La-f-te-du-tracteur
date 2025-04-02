const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const Order = sequelize.define('Order', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        Users_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Users',
                key: 'id'
            },
            onDelete: 'CASCADE'
        }
    }, {
        tableName: 'orders',
        timestamps: false
    });

    // Définir les relations
    Order.associate = (models) => {
        Order.belongsTo(models.User, {
            foreignKey: 'Users_id',
            as: 'user'
        });
        Order.hasMany(models.OrderItem, {
            foreignKey: 'order_id',
            as: 'orderItems'
        });
    };

    return Order;
};
