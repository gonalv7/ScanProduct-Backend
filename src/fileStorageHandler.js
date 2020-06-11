const cloudinary = require('cloudinary').v2;

const initialize = (config) => {

  cloudinary.config({ 
    cloud_name: config.cloud_name, 
    api_key: config.api_key, 
    api_secret: config.api_secret 
  });

  const uploadBase64Image = (fileString,fileName) => new Promise((resolve, reject) => {
    cloudinary.uploader.upload(fileString,  { public_id: fileName }, (error, result) => {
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