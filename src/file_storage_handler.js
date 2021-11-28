const Cloudinary = require('cloudinary').v2;
const Config = require('./config');

exports.initialize = () =>
  Cloudinary.config({
    cloudinary_cloud_name: Config.file_storage.cloudinary_cloud_name,
    cloudinary_api_key: Config.file_storage.cloudinary_api_key,
    cloudinary_api_key: Config.file_storage.cloudinary_api_key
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
