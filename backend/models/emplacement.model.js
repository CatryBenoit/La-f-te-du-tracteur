const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    return sequelize.define(
        "Emplacement",
        {
            id: {
                type: DataTypes.INTEGER, // Type SERIAL = INTEGER avec auto-incrémentation
                autoIncrement: true,
                primaryKey: true,
            },
            lat: {
                type: DataTypes.DECIMAL(17, 15),
                allowNull: false,
            },
            lon: {
                type: DataTypes.DECIMAL(17, 15),
                allowNull: false,
            },
        },
        {
            tableName: "emplacement",
            timestamps: false,
        }
    );
};
