const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    const FaqCategory = sequelize.define("FaqCategory", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        label: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, {
        tableName: "faq_category",
        timestamps: false
    });

    FaqCategory.associate = (models) => {
        FaqCategory.hasMany(models.FAQ, {
            foreignKey: "categoryId",
            as: "faqs"
        });

        FaqCategory.hasMany(models.FaqCategoryTranslation, {
            foreignKey: "faq_category_id",
            as: "translations"
        });
    };

    return FaqCategory;
};
