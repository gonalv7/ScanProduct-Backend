const Cloudinary = require('cloudinary').v2;
const Config = require('./config');

exports.initialize = () =>
  Cloudinary.config({
    cloud_name: Config.file_storage.cloudinary_cloud_name,
    api_key: Config.file_storage.cloudinary_api_key,
    api_secret: Config.file_storage.cloudinary_api_secret
  });

exports.uploadBase64Image = async (fileString, fileName) => {
  try {
    return await Cloudinary.uploader.upload(fileString, {
      public_id: fileName
    });
  } catch (error) {
    throw new Error('Error uploading file: ' + error);
  }
};
