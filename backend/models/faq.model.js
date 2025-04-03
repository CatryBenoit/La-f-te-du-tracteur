const {DataTypes} = require('sequelize');

module.exports = (sequelize) => {
    const FAQ = sequelize.define("FAQ", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        question: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        answer: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        category_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "faq_category",
                key: "id"
            }
        }
    }, {
        tableName: "faq",
        timestamps: false, // <-- désactive createdAt et updatedAt
        freezeTableName: true
    });

    FAQ.associate = (models) => {
        FAQ.belongsTo(models.FaqCategory, {
            foreignKey: "category_id",
            as: "category"
        });
    };

    return FAQ;
};
