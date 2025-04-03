const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const Faq = sequelize.define('Faq', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        category_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'faq_category',
                key: 'id'
            }
        }
    }, {
        tableName: 'faq',
        timestamps: false
    });

    // Définir les relations
    Faq.associate = (models) => {
        Faq.belongsTo(models.FaqCategory, {
            foreignKey: 'category_id',
            as: 'faqCategory'
        });
        Faq.hasMany(models.FaqTranslation, {
            foreignKey: 'faq_id',
            as: 'faqTranslations'
        });
    };

    return Faq;
};
