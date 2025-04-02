const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const EventDate = sequelize.define('EventDate', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        activity_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Activity',
                key: 'id'
            },
            onDelete: 'CASCADE'
        },
        start_time: {
            type: DataTypes.STRING(255),
            allowNull: true
        },
        end_time: {
            type: DataTypes.STRING(255),
            allowNull: true
        }
    }, {
        tableName: 'event_date',
        timestamps: false
    });

    // Définir les relations
    EventDate.associate = (models) => {
        EventDate.belongsTo(models.Activity, {
            foreignKey: 'activity_id',
            as: 'activity'
        });
    };

    return EventDate;
};
