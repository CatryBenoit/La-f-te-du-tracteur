const { DataTypes } = require('sequelize');

module.exports = function (sequelize) {
    const Event = sequelize.define('Event', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        provider_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id'
            },
        },
        event_type_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'event_types',
                key: 'id'
            },
        },
        imageurl: {
            type: DataTypes.STRING(255),
            allowNull: true
        },
        id_emplacement: {
            type: DataTypes.INTEGER,
            references: {
                model: 'emplacement',
                key: 'id'
            },
            allowNull: true
        },
        title: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false
        }
    }, {
        tableName: 'events',
        timestamps: false
    });

    // Définition des relations
    Event.associate = (models) => {
        Event.belongsTo(models.User, { foreignKey: 'provider_id' });
        Event.belongsTo(models.EventType, { foreignKey: 'event_type_id' });
        Event.belongsTo(models.Emplacement, { foreignKey: 'id_emplacement', as: 'emplacement' });
        Event.hasMany(models.EventDate, { foreignKey: 'event_id' });
    };

    return Event;
};
