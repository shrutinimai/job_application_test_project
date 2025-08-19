const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');


class Attachment extends Model {}


Attachment.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    applicationId: { type: DataTypes.INTEGER, allowNull: false },
    filePath: { type: DataTypes.STRING, allowNull: false },
    fileType: { type: DataTypes.STRING, allowNull: false },
}, { sequelize, modelName: 'Attachment', tableName: 'attachments' });


module.exports = Attachment;