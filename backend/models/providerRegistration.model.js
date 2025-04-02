const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const ProviderRegistration = sequelize.define('ProviderRegistration', {
        id_provider_registration: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false
        },
        presentation: {
            type: DataTypes.STRING,
            allowNull: false
        },
        id_Users: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id'
            }
        }
    }, {
        tableName: 'provider_registration',
        timestamps: false
    });

    // Définir les relations
    ProviderRegistration.associate = (models) => {
        ProviderRegistration.belongsTo(models.User, {
            foreignKey: 'id_Users',
            as: 'provider'
        });
    };

    return ProviderRegistration;
};
