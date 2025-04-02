const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    return sequelize.define(
        "EventType",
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
            label: {
                type: DataTypes.STRING(255),
                allowNull: false,
            }
        },
        {
            tableName: "event_types",
            timestamps: false,
        }
    );
};
