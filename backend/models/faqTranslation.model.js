const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const FaqTranslation = sequelize.define('FaqTranslation', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        faq_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'faq',
                key: 'id'
            },
            onDelete: 'CASCADE'
        },
        language_code: {
            type: DataTypes.STRING(10),
            allowNull: false,
            references: {
                model: 'languages',
                key: 'code'
            }
        },
        question: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        answer: {
            type: DataTypes.TEXT,
            allowNull: false
        }
    }, {
        tableName: 'faq_translations',
        timestamps: false
    });

    // Définir les relations
    FaqTranslation.associate = (models) => {
        FaqTranslation.belongsTo(models.Faq, {
            foreignKey: 'faq_id',
            as: 'faq'
        });
        FaqTranslation.belongsTo(models.Language, {
            foreignKey: 'language_code',
            as: 'language'
        });
    };

    return FaqTranslation;
};
