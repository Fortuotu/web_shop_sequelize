const Sequelize = require("sequelize");

const sequelize = new Sequelize('app_db', 'app', 'app_pw', {
  host: 'localhost',
  port: 3306,
  dialect: 'mysql'
});

module.exports = sequelize;