const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');


class Company extends Model {}


Company.init({
id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
userId: { type: DataTypes.INTEGER, allowNull: false },
name: { type: DataTypes.STRING, allowNull: false },
website: { type: DataTypes.STRING },
industry: { type: DataTypes.STRING },
size: { type: DataTypes.STRING },
contactName: { type: DataTypes.STRING },
contactEmail: { type: DataTypes.STRING },
notes: { type: DataTypes.TEXT },
}, { sequelize, modelName: 'Company', tableName: 'companies' });


module.exports = Company;