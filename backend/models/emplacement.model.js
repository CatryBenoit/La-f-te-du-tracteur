const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    const Emplacement = sequelize.define(
        "Emplacement",
        {
            id: {
                type: DataTypes.INTEGER,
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

    // Définition des relations
    Emplacement.associate = (models) => {
        Emplacement.hasOne(models.Event, { foreignKey: "id_emplacement", as: "event" });
    };

    return Emplacement;
};
