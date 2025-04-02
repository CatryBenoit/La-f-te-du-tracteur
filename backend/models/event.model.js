const {DataTypes} = require('sequelize');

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
                model: 'Users',
                key: 'id'
            },
            onDelete: 'CASCADE'
        }
    }, {
        tableName: 'event',
        timestamps: false
    });

    // Définir les relations
    Event.associate = (models) => {
        Event.belongsTo(models.User, {
            foreignKey: 'provider_id',
            as: 'provider'
        });
        Event.hasMany(models.EventTranslation, {
            foreignKey: 'event_id',
            as: 'eventTranslations'
        });
    };

    return Event;
};
