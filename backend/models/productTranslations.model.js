const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const ProductTranslation = sequelize.define('ProductTranslation', {
        product_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'products',
                key: 'id'
            },
            onDelete: 'CASCADE'
        },
        language_id: {
            type: DataTypes.STRING(10),
            allowNull: false,
            references: {
                model: 'languages',
                key: 'code'
            }
        },
        name: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false
        }
    }, {
        tableName: 'product_translations',
        timestamps: false,
        primaryKey: ['product_id', 'language_id']
    });

    // Définir les relations
    ProductTranslation.associate = (models) => {
        ProductTranslation.belongsTo(models.Product, {
            foreignKey: 'product_id',
            as: 'product'
        });
        ProductTranslation.belongsTo(models.Language, {
            foreignKey: 'language_id',
            as: 'language'
        });
    };

    return ProductTranslation;
};
