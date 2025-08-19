const sequelize = require('../config/db');
const User = require('./User');
const Company = require('./Company');
const JobListing = require('./JobListing');
const Application = require('./Application');
const Reminder = require('./Reminder');
const Note = require('./Note');
const Attachment = require('./Attachment');

User.hasMany(Application, { foreignKey: 'userId', onDelete: 'CASCADE' });
Application.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Company, { foreignKey: 'userId', onDelete: 'CASCADE' });
Company.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(JobListing, { foreignKey: 'userId', onDelete: 'CASCADE' });
JobListing.belongsTo(User, { foreignKey: 'userId' });

Company.hasMany(JobListing, { foreignKey: 'companyId', onDelete: 'CASCADE' });
JobListing.belongsTo(Company, { foreignKey: 'companyId' });

Company.hasMany(Application, { foreignKey: 'companyId', onDelete: 'SET NULL' });
Application.belongsTo(Company, { foreignKey: 'companyId' });

JobListing.hasMany(Application, { foreignKey: 'jobListingId', onDelete: 'SET NULL' });
Application.belongsTo(JobListing, { foreignKey: 'jobListingId' });

Application.hasMany(Reminder, { foreignKey: 'applicationId', onDelete: 'CASCADE' });
Reminder.belongsTo(Application, { foreignKey: 'applicationId' });

Application.hasMany(Note, { foreignKey: 'applicationId', onDelete: 'CASCADE' });
Note.belongsTo(Application, { foreignKey: 'applicationId' });

Application.hasMany(Attachment, { foreignKey: 'applicationId', onDelete: 'CASCADE' });
Attachment.belongsTo(Application, { foreignKey: 'applicationId' });


module.exports = {
  sequelize,
  User,
  Company,
  JobListing,
  Application,
  Reminder,
  Note,
  Attachment,
};