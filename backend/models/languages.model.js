const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    return sequelize.define(
        "Language",
        {
            code: {
                type: DataTypes.STRING(10),
                allowNull: false,
                primaryKey: true,
            },
            name: {
                type: DataTypes.STRING(100),
                allowNull: false,
            },
        },
        {
            tableName: "languages",
            timestamps: false,
        }
    );
};
