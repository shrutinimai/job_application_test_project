const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');


class Note extends Model {}


Note.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    applicationId: { type: DataTypes.INTEGER, allowNull: false },
    content: { type: DataTypes.TEXT, allowNull: false },
}, { sequelize, modelName: 'Note', tableName: 'notes' });


module.exports = Note;