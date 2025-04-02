const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Registration = sequelize.define('Registration', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        public_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        event_date_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'event_dates',
                key: 'id'
            },
            onDelete: 'CASCADE'
        }
    }, {
        tableName: 'registrations',
        timestamps: true
    });

    Registration.associate = (models) => {
        Registration.belongsTo(models.EventDate, { foreignKey: 'event_date_id' });
    };

    return Registration;
};
