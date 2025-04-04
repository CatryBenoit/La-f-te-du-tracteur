const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const Defileur = sequelize.define('Defileur', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            unique: true,
            references: {
                model: 'users',
                key: 'id'
            },
            onDelete: 'CASCADE'
        },
        tractor_brand: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        tractor_model: {
            type: DataTypes.STRING(50),
            allowNull: true
        },
        tractor_horsepower: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        tractor_image: {
            type: DataTypes.STRING(255),
            allowNull: true
        },
        tractor_year: { // Ajout du champ année
            type: DataTypes.INTEGER,
            allowNull: true,  // L'année peut être optionnelle
            validate: {
                isInt: {
                    msg: "L'année doit être un nombre entier"
                },
                min: 1900, // L'année ne peut pas être avant 1900
                max: new Date().getFullYear() // L'année ne peut pas être dans le futur
            }
        },
        validate: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            allowNull: false
        }
    }, {
        tableName: 'defileur',
        timestamps: false
    });

    // Définir la relation
    Defileur.associate = (models) => {
        Defileur.belongsTo(models.User, {
            foreignKey: 'user_id',
            as: 'user'
        });
    };

    return Defileur;
};
