const assert = require('assert');
const dotenv = require('dotenv');

// read in the .env file
dotenv.config();

// capture the environment variables from .env file
const {
  PORT,
  CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_API_KEY,
  CLOUDINARY_API_SECRET,
  DATABASE1_URL,
  FIREBASE_CREDENTIAL_PATH
} = process.env;

assert(PORT, 'PORT configuration is required.');
assert(FIREBASE_CREDENTIAL_PATH, 'FIREBASE_CREDENTIAL_PATH required.');
assert(CLOUDINARY_CLOUD_NAME, 'CLOUDINARY_CLOUD_NAME configuration is required.');
assert(CLOUDINARY_API_KEY, 'CLOUDINARY_API_KEY configuration is required.');
assert(CLOUDINARY_API_SECRET, 'CLOUDINARY_API_SECRET configuration is required.');

module.exports = {
  port: PORT || 3000,
  db: {
    DATABASE1_URL: DATABASE1_URL
  },
  security: {
    firebase_credential_path: FIREBASE_CREDENTIAL_PATH
  },
  file_storage: {
    cloudinary_cloud_name: CLOUDINARY_CLOUD_NAME,
    cloudinary_api_key: CLOUDINARY_API_KEY,
    cloudinary_api_secret: CLOUDINARY_API_SECRET
  }
};
