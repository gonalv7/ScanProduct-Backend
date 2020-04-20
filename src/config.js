const assert = require("assert");
const dotenv = require("dotenv");

// read in the .env file
dotenv.config();

// capture the environment variables from .env file
const { 
  PORT,
  URL,
  CLOUD_NAME,
  API_KEY,
  API_SECRET,
  DATABASE_URL,
  FIREBASE_CREDENTIAL_PATH
} = process.env;

assert(PORT, "PORT configuration is required.");
assert(URL, "URL configuration is required.");
assert(FIREBASE_CREDENTIAL_PATH, "FIREBASE_CREDENTIAL_PATH required.");
assert(CLOUD_NAME, "CLOUD_NAME configuration is required.");
assert(API_KEY, "API_KEY configuration is required.");
assert(API_SECRET, "API_SECRET configuration is required.");

module.exports = {
  port: PORT,
  url: URL,
  db: {
    database_url: DATABASE_URL
  },
  security: {
    firebase_credential_path: FIREBASE_CREDENTIAL_PATH
  },
  file_storage: {
    cloud_name: CLOUD_NAME,
    api_key: API_KEY,
    api_secret: API_SECRET
  }
};
