const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');


class Reminder extends Model {}


Reminder.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false }, 
    applicationId: { type: DataTypes.INTEGER, allowNull: false },
    remindAt: { type: DataTypes.DATE, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    subject: { type: DataTypes.STRING, allowNull: false },
    message: { type: DataTypes.TEXT, allowNull: false },
    sentAt: { type: DataTypes.DATE, allowNull: true },
}, { sequelize, modelName: 'Reminder', tableName: 'reminders' });


module.exports = Reminder;