const { DataTypes } = require('sequelize');

module.exports = function (sequelize) {
    const Product = sequelize.define('Product', {
        id: {
            autoIncrement: true, primaryKey: true, type: DataTypes.INTEGER, allowNull: false
        },
        name: { type: DataTypes.STRING(150), allowNull: false },
        description: { type: DataTypes.TEXT },
        price: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
            validate: { min: 0.01 }
        },
        stock: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
            validate: { min: 0 }
        },
        type: {
            type: DataTypes.INTEGER,
            validate: { isIn: [[1, 2, 3, 4]] } // 1 = goodies, 2 = repas, etc.
        },
        provider_id: { // Changé de providerId à provider_id
            type: DataTypes.INTEGER,
            references: { model: 'users', key: 'id' },
            onDelete: 'CASCADE'
        },
        image_path: { // Changé de imagePath à image_path
            type: DataTypes.STRING(255)
        },
        created_at: { // Changé de createdAt à created_at
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        }
    }, {
        tableName: 'products',
        timestamps: false // Désactive les timestamps automatiques (createdAt et updatedAt)
    });

    Product.associate = function (models) {
        Product.belongsTo(models.User, { foreignKey: 'provider_id', as: 'provider' }); // Changé foreignKey
    };

    return Product;
};
