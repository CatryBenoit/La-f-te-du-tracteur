const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    const FaqCategoryTranslation = sequelize.define("FaqCategoryTranslation", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        faq_category_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "faq_category",
                key: "id"
            }
        },
        language_code: {
            type: DataTypes.STRING(10),
            allowNull: false
        },
        label: {
            type: DataTypes.STRING(255),
            allowNull: false
        }
    }, {
        tableName: "faq_category_translations",
        timestamps: false
    });

    FaqCategoryTranslation.associate = (models) => {
        FaqCategoryTranslation.belongsTo(models.FaqCategory, {
            foreignKey: "faq_category_id",
            as: "category"
        });
    };

    return FaqCategoryTranslation;
};
