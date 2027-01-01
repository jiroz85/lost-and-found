const path = require("node:path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const dialect = process.env.DB_DIALECT || "mysql";

function configFor(environment) {
  const database = {
    development: process.env.DB_NAME,
    test: process.env.DB_NAME_TEST,
    production: process.env.DB_NAME_PRODUCTION || process.env.DB_NAME,
  }[environment];

  return {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    dialect,
    logging: false,
  };
}

function getConfig(environment = process.env.NODE_ENV || "development") {
  if (!["development", "test", "production"].includes(environment)) {
    throw new Error(`Unsupported database environment: ${environment}`);
  }

  const config = configFor(environment);
  const missing = Object.entries({
    DB_HOST: config.host,
    DB_NAME: config.database,
    DB_USER: config.username,
  })
    .filter(([, value]) => value === undefined || value === "")
    .map(([name]) => name);

  if (config.password === undefined) {
    missing.push("DB_PASSWORD");
  }

  if (missing.length > 0) {
    throw new Error(`Missing database environment variables: ${missing.join(", ")}`);
  }

  if (config.dialect !== "mysql") {
    throw new Error("DB_DIALECT must be mysql.");
  }

  if (environment === "test") {
    const productionNames = [
      process.env.DB_NAME,
      process.env.DB_NAME_PRODUCTION,
    ].filter(Boolean);

    if (productionNames.includes(config.database)) {
      throw new Error("DB_NAME_TEST must be different from development and production databases.");
    }
  }

  return config;
}

if (process.env.NODE_ENV === "test") {
  getConfig("test");
}

module.exports = {
  development: configFor("development"),
  test: configFor("test"),
  production: configFor("production"),
  getConfig,
};
