const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const Registration = sequelize.define('Registration', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        client_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Users',
                key: 'id'
            },
            onDelete: 'CASCADE'
        },
        event_date_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'EventDate',
                key: 'id'
            },
            onDelete: 'CASCADE'
        }
    }, {
        tableName: 'registration',
        timestamps: false
    });

    // Définir les relations
    Registration.associate = (models) => {
        Registration.belongsTo(models.User, {
            foreignKey: 'client_id',
            as: 'client'
        });
        Registration.belongsTo(models.EventDate, {
            foreignKey: 'event_date_id',
            as: 'eventDate'
        });
    };

    return Registration;
};
