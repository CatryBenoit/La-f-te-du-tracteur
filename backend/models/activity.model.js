const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const Activity = sequelize.define('Activity', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        provider_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Users',
                key: 'id'
            },
        },
        activity_type_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'ActivityType',
                key: 'id'
            },

        },
        imageurl: {
            type: DataTypes.STRING(255),
            allowNull: true
        },
        id_emplacement: {
            type: DataTypes.INTEGER,
            references: {
                model: 'Emplacement',
                key: 'id'
            },
            allowNull: true
        }
    }, {
        tableName: 'activity',
        timestamps: false
    });

    // Définir les relations
    Activity.associate = (models) => {
        Activity.belongsTo(models.User, {
            foreignKey: 'provider_id'
        });
        Activity.belongsTo(models.ActivityType, {
            foreignKey: 'activity_type_id'
        });
        Activity.belongsTo(models.Emplacement, {
            foreignKey: 'id_emplacement',
            as: 'emplacement'
        });
        Activity.hasMany(models.EventDate, {
            foreignKey: 'activity_id'
        });
        Activity.hasMany(models.ActivityTranslation, {
            foreignKey: 'activity_id'
        });
    };

    return Activity;
};
