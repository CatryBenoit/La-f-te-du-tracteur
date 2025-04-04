const {DataTypes} = require('sequelize');
const bcrypt = require('bcryptjs');

module.exports = function (sequelize) {
    const User = sequelize.define('User', {
        id: {
            autoIncrement: true, primaryKey: true, type: DataTypes.INTEGER, allowNull: false
        }, firstName: {
            type: DataTypes.STRING, allowNull: false
        }, lastName: {
            type: DataTypes.STRING, allowNull: false
        }, emailId: {
            type: DataTypes.STRING, validate: {isEmail: true}, unique: true
        }, password: {
            type: DataTypes.STRING, allowNull: false,
        }, title: {
            type: DataTypes.STRING, allowNull: true
        }, description: {
            type: DataTypes.STRING, allowNull: true
        }, imageUrl: {
            type: DataTypes.STRING, allowNull: true,
        }, counter: {
            type: DataTypes.INTEGER, allowNull: true, defaultValue: 0
        }, userTypeId: {
            type: DataTypes.INTEGER, references: {
                model: 'user_types', key: 'id'
            }, allowNull: false
        }
    }, {
        tableName: 'users', hooks: {
            beforeCreate: async (user) => {
                user.password = await bcrypt.hash(user.password, 10);
            }
        }
    });

    User.associate = function (models) {
        User.belongsTo(models.UserType, {foreignKey: 'userTypeId'});
    };

    return User;
}
