const cloudinary = require('cloudinary').v2;

const initialize = (config) => {

  cloudinary.config({ 
    cloud_name: config.cloud_name, 
    api_key: config.api_key, 
    api_secret: config.api_secret 
  });

  const uploadImage = (file) => new Promise((resolve, reject) => {
    cloudinary.uploader.upload("my_image.jpg", (error, result) => {
      if (error) {
        reject(error);
      }
      resolve(result);
    });
  });

  return {
    uploadImage: uploadImage
  }
}

module.exports.initialize = initialize;