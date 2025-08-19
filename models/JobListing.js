const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');


class JobListing extends Model {}


JobListing.init({
id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
userId: { type: DataTypes.INTEGER, allowNull: false },
companyId: { type: DataTypes.INTEGER },
title: { type: DataTypes.STRING, allowNull: false },
url: { type: DataTypes.STRING },
location: { type: DataTypes.STRING },
description: { type: DataTypes.TEXT },
savedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
}, { sequelize, modelName: 'JobListing', tableName: 'job_listings' });


module.exports = JobListing;