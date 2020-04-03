const { Storage } = require('@google-cloud/storage');

const initialize = (config) => {

  const storage = new Storage({
    projectId: config.google_cloud_project_id,
    keyFilename: config.google_cloud_keyfile,
  });

  const uploadDocument = (request, next) => {
    if (!request) {
      return next();
    }
    const bucketName = config.default_bucket_name;
    const bucket = storage.bucket(bucketName);
    const gcsFileName = `${Date.now()}-${request.file.originalname}`;
    const file = bucket.file(gcsFileName);
    const file_url = `https://storage.googleapis.com/${bucketName}/${gcsFileName}`;

    const stream = file.createWriteStream({
      metadata: {
        contentType: request.file.mimetype,
      },
    });

    stream.on('error', (err) => {
      request.file.cloudStorageError = err;
      next(err);
    });

    stream.on('finish', () => {
      request.file.cloudStorageObject = gcsFileName;

      file.makePublic()
        .then(() => {
          request.file.filegcsUrl = file_url;
          next();
        });
    });
    stream.end(request.file.buffer);

    return file_url;
  }

  return {
    uploadDocument: uploadDocument
  }
}

module.exports.initialize = initialize;