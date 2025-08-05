const { Sequelize, DataTypes } = require('sequelize');
const sequelize = new Sequelize('terrasync', 'postgres', '1234', {
  host: 'localhost',
  dialect: 'postgres', // or 'mysql', 'sqlite', etc.
});

const db = {};
db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.User = require('./User')(sequelize, DataTypes);
db.Zone = require('./Zone')(sequelize, DataTypes);

module.exports = db;
