const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const ActivityTypeTranslation = sequelize.define('ActivityTypeTranslation', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        activity_type_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'ActivityType',
                key: 'id'
            }
        },
        label: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        language_code: {
            type: DataTypes.STRING(10),
            allowNull: false,
            references: {
                model: 'Languages',
                key: 'code'
            }
        }
    }, {
        tableName: 'activity_type_translations',
        timestamps: false // Si vous n'avez pas de colonnes `createdAt` et `updatedAt`
    });

    // Définir les relations
    ActivityTypeTranslation.associate = (models) => {
        ActivityTypeTranslation.belongsTo(models.ActivityType, {
            foreignKey: 'activity_type_id',
            as: 'activityType'
        });

        ActivityTypeTranslation.belongsTo(models.Language, {
            foreignKey: 'language_code',
            as: 'language'
        });
    };

    return ActivityTypeTranslation;
};
