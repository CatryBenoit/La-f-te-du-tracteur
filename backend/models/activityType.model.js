const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    return sequelize.define(
        "ActivityType",
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            image_url: {
                type: DataTypes.STRING(255),
                allowNull: true,
            },
        },
        {
            tableName: "activity_type",
            timestamps: false,
        }
    );
};