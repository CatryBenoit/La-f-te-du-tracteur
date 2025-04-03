const {DataTypes} = require('sequelize');

module.exports = (sequelize) => {
    const Event = sequelize.define('Event', {
        id: {
            type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false
        }, title: {
            type: DataTypes.STRING(255), allowNull: false
        }, description: {
            type: DataTypes.TEXT, allowNull: false
        }, image_path: {
            type: DataTypes.STRING, allowNull: true
        }, provider_id: {
            type: DataTypes.INTEGER, allowNull: false
        }
    }, {
        tableName: 'events', timestamps: true
    });

    Event.associate = (models) => {
        Event.hasMany(models.EventDate, {foreignKey: 'event_id', onDelete: 'CASCADE', as: 'schedules'});
        Event.belongsTo(models.User, { as: "provider", foreignKey: "provider_id" });
    };

    return Event;
};
