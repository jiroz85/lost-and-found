const { Sequelize } = require("sequelize");
const { getConfig } = require("./database");

const config = getConfig();

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  {
    host: config.host,
    port: config.port,
    dialect: config.dialect,
    logging: config.logging,
    define: {
      timestamps: true,
      underscored: true,
    },
  },
);

async function testConnection() {
  try {
    await sequelize.authenticate();
  } catch (error) {
    throw new Error("MySQL connection failed. Check the database environment settings.", {
      cause: error,
    });
  }
}

module.exports = {
  sequelize,
  testConnection,
};
