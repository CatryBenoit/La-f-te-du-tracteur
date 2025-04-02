const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const EventTranslation = sequelize.define('EventTranslation', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        event_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Event',
                key: 'id'
            },
            onDelete: 'CASCADE'
        },
        language_code: {
            type: DataTypes.STRING(10),
            allowNull: false,
            references: {
                model: 'Languages',
                key: 'code'
            },
            onDelete: 'CASCADE'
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
        tableName: 'event_translations',
        timestamps: false
    });

    // Définir les relations
    EventTranslation.associate = (models) => {
        EventTranslation.belongsTo(models.Event, {
            foreignKey: 'event_id',
            as: 'event'
        });
        EventTranslation.belongsTo(models.Language, {
            foreignKey: 'language_code',
            as: 'language'
        });
    };

    return EventTranslation;
};
