const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const Product = sequelize.define('Product', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        price: {
            type: DataTypes.ARRAY(DataTypes.DECIMAL(10, 2)),
            allowNull: false
        },
        stock: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        type: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                isIn: [[1, 2, 3, 4]]
            }
        },
        image_path: {
            type: DataTypes.ARRAY(DataTypes.STRING(255)),
            allowNull: false
        },
        provider_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id'
            }
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false
        }
    }, {
        tableName: 'products',
        timestamps: false
    });

    // Définir les relations
    Product.associate = (models) => {
        Product.belongsTo(models.User, {
            foreignKey: 'provider_id',
            as: 'provider'
        });
        Product.hasMany(models.OrderItem, {
            foreignKey: 'product_id',
            as: 'orderItems'
        });
        Product.hasMany(models.ProductTranslation, {
            foreignKey: 'product_id',
            as: 'productTranslations'
        });
    };

    return Product;
};
