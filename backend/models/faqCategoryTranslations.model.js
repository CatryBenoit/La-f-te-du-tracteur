const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const FaqCategoryTranslation = sequelize.define('FaqCategoryTranslation', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        faq_category_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'faq_category',
                key: 'id'
            }
        },
        language_code: {
            type: DataTypes.STRING(10),
            allowNull: false,
            references: {
                model: 'languages',
                key: 'code'
            }
        },
        label: {
            type: DataTypes.STRING(255),
            allowNull: false
        }
    }, {
        tableName: 'faq_category_translations',
        timestamps: false
    });

    // Définir les relations
    FaqCategoryTranslation.associate = (models) => {
        FaqCategoryTranslation.belongsTo(models.FaqCategory, {
            foreignKey: 'faq_category_id',
            as: 'faqCategory'
        });
        FaqCategoryTranslation.belongsTo(models.Language, {
            foreignKey: 'language_code',
            as: 'language'
        });
    };

    return FaqCategoryTranslation;
};
