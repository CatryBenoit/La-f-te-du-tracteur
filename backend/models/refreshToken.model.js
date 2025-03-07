const config = require("../config/auth.config");
const {v4: uuidv4} = require("uuid");
const {DataTypes} = require('sequelize');

module.exports = (sequelize) => {
    const RefreshToken = sequelize.define("RefreshToken", {
        token: {
            type: DataTypes.STRING,
        }, expiryDate: {
            type: DataTypes.DATE,
        },
    }, {
        tableName: 'refresh_tokens'
    });

    RefreshToken.associate = (models) => {
        RefreshToken.belongsTo(models.User, {
            foreignKey: "userId", onDelete: "CASCADE",
        });
    };

    RefreshToken.createToken = async function (user) {
        let expiredAt = new Date();
        expiredAt.setSeconds(expiredAt.getSeconds() + config.jwtRefreshExpiration);
        let _token = uuidv4();
        let refreshToken = await this.create({
            token: _token, expiryDate: expiredAt.getTime(), userId: user.id
        });
        return refreshToken.token;
    };

    RefreshToken.verifyExpiration = (token) => {
        return new Date() > token.expiryDate;
    };

    RefreshToken.revokeToken = async function (token) {
        await this.destroy({where: {token}});
    };

    return RefreshToken;
};
