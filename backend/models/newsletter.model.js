const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    return sequelize.define("newsletter", {
        
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        }
    });
};