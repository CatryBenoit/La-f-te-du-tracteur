const {DataTypes} = require('sequelize');

module.exports = (sequelize) => {
    const EventDate = sequelize.define('EventDate', {
        id: {
            type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false
        }, event_id: {
            type: DataTypes.INTEGER, allowNull: false, references: {
                model: 'events', key: 'id'
            }, onDelete: 'CASCADE'
        }, start_time: {
            type: DataTypes.TIME, allowNull: false
        }, end_time: {
            type: DataTypes.TIME, allowNull: false
        }
    }, {
        tableName: 'event_dates', timestamps: true
    });

    EventDate.associate = (models) => {
        EventDate.belongsTo(models.Event, {foreignKey: 'event_id'});
        EventDate.hasMany(models.Registration, {foreignKey: 'event_date_id', onDelete: 'CASCADE'});
    };

    return EventDate;
};
