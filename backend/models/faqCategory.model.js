const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const FaqCategory = sequelize.define('FaqCategory', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        }
    }, {
        tableName: 'faq_category',
        timestamps: false
    });

    // Définir les relations
    FaqCategory.associate = (models) => {
        FaqCategory.hasMany(models.Faq, {
            foreignKey: 'category_id',
            as: 'faqs'
        });
        FaqCategory.hasMany(models.FaqCategoryTranslation, {
            foreignKey: 'faq_category_id',
            as: 'faqCategoryTranslations'
        });
    };

    return FaqCategory;
};
