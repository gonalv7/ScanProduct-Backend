const cloudinary = require('cloudinary').v2;

const initialize = (config) => {

  cloudinary.config({ 
    cloud_name: config.cloud_name, 
    api_key: config.api_key, 
    api_secret: config.api_secret 
  });

  const uploadBase64Image = (fileString) => new Promise((resolve, reject) => {
    cloudinary.uploader.upload(fileString, (error, result) => {
      if (error) {
        reject(error);
      }
      resolve(result);
    });
  });

  return {
    uploadBase64Image: uploadBase64Image
  }
}

module.exports.initialize = initialize;