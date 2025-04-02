const {DataTypes} = require('sequelize');

module.exports = function (sequelize) {
    const ActivityTranslation = sequelize.define('ActivityTranslation', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        activity_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Activity',
                key: 'id'
            }
        },
        language_code: {
            type: DataTypes.STRING(10),
            allowNull: false,
            references: {
                model: 'Languages',
                key: 'code'
            }
        },
        title: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false
        }
    }, {
        tableName: 'activity_translations',
        timestamps: false
    });

    // Définir les relations
    ActivityTranslation.associate = (models) => {
        ActivityTranslation.belongsTo(models.Activity, {
            foreignKey: 'activity_id',
            as: 'activity'
        });
        ActivityTranslation.belongsTo(models.Language, {
            foreignKey: 'language_code',
            as: 'language'
        });
    };

    return ActivityTranslation;
};
