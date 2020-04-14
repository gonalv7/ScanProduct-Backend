const assert = require("assert");
const dotenv = require("dotenv");

// read in the .env file
dotenv.config();

// capture the environment variables from .env file
const { PORT,
  URL,
  // VALID_INCOMING_USERS,
  // DEFAULT_BUCKET_NAME,
  // GOOGLE_CLOUD_PROJECT_ID,
  // GOOGLE_CLOUD_KEYFILE,
  DATABASE_URL,
  FIREBASE_CREDENTIAL_PATH
} = process.env;

assert(PORT, "PORT configuration is required.");
assert(URL, "URL configuration is required.");
assert(FIREBASE_CREDENTIAL_PATH, "FIREBASE_CREDENTIAL_PATH required.");
// assert(DEFAULT_BUCKET_NAME, "DEFAULT_BUCKET_NAME configuration is required.");
// assert(GOOGLE_CLOUD_PROJECT_ID, "GOOGLE_CLOUD_PROJECT_ID configuration is required.");
// assert(GOOGLE_CLOUD_KEYFILE, "GOOGLE_CLOUD_KEYFILE configuration is required.");

module.exports = {
  port: PORT,
  url: URL,
  db: {
    database_url: DATABASE_URL
  },
  security: {
    firebase_credential_path: FIREBASE_CREDENTIAL_PATH
  },
  // file_storage: {
  //   default_bucket_name: DEFAULT_BUCKET_NAME,
  //   google_cloud_project_id: GOOGLE_CLOUD_PROJECT_ID,
  //   google_cloud_keyfile: GOOGLE_CLOUD_KEYFILE
  // }
};