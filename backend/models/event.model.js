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
        }, id_emplacement: {
            type: DataTypes.INTEGER,
            references: {
                model: 'emplacement',
                key: 'id'
            },
            allowNull: true
        },
    }, {
        tableName: 'events', timestamps: true
    });

    Event.associate = (models) => {
        Event.hasMany(models.EventDate, {foreignKey: 'event_id', onDelete: 'CASCADE', as: 'schedules'});
        Event.belongsTo(models.User, { as: "provider", foreignKey: "provider_id" });
        Event.belongsTo(models.EventType, { foreignKey: 'event_type_id' });
        Event.belongsTo(models.Emplacement, { foreignKey: 'id_emplacement', as: 'emplacement' });
    };

    return Event;
};
