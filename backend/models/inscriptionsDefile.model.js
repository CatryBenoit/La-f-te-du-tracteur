const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const InscriptionsDefile = sequelize.define('InscriptionsDefile', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        nom: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        prenom: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        email: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true
        },
        presentation: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        confirmee: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        }
    }, {
        tableName: 'inscriptions_defile',
        timestamps: false
    });

    return InscriptionsDefile;
};
