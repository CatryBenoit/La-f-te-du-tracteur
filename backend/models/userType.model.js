const {DataTypes} = require('sequelize');
module.exports = function (sequelize) {
    const UserType = sequelize.define('UserType', {
        id: {
            autoIncrement: true,
            primaryKey: true,
            type: DataTypes.INTEGER,
            allowNull: false
        },
        type: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {isIn: [['public', 'provider', 'organizer']]}
        },
    }, {
        tableName: 'user_types'
    });

    UserType.associate = function(models) {
        UserType.hasMany(models.User, { foreignKey: 'userTypeId' });
    };

    return UserType;
}