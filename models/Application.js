const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Application extends Model {}

Application.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    companyId: { type: DataTypes.INTEGER },
    jobListingId: { type: DataTypes.INTEGER },
    companyName: { type: DataTypes.STRING, allowNull: false },
    jobTitle: { type: DataTypes.STRING, allowNull: false },
    applicationDate: { type: DataTypes.DATEONLY, allowNull: false },
    status: { type: DataTypes.ENUM('applied','interview','offer','rejected','accepted','on-hold'), defaultValue: 'applied' },
    source: { type: DataTypes.STRING },
    notes: { type: DataTypes.TEXT },
}, { sequelize, modelName: 'Application', tableName: 'applications' });

module.exports = Application;