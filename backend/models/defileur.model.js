const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const Defileur = sequelize.define('Defileur', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        Users_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Users',
                key: 'id'
            },
            onDelete: 'CASCADE'
        },
        tractor_model: {
            type: DataTypes.STRING(50),
            allowNull: true
        },
        tractor_image: {
            type: DataTypes.STRING(255),
            allowNull: true
        }
    }, {
        tableName: 'defileur',
        timestamps: false
    });

    // Définir la relation
    Defileur.associate = (models) => {
        Defileur.belongsTo(models.User, {
            foreignKey: 'Users_id',
            as: 'user'
        });
    };

    return Defileur;
};
