const firebaseAdmin = require('firebase-admin');

const initialize = (config) => {

  firebaseAdmin.initializeApp({
    credential: firebaseAdmin.credential.cert(config.firebase_credential_path),
    databaseURL: "https://scanproduct-9565f.firebaseio.com"
  });

  const getAuthToken = (request, next) => {
    if (
      request.headers.authorization &&
      request.headers.authorization.split(' ')[0] === 'Bearer'
    ) {
      request.authToken = request.headers.authorization.split(' ')[1];
    } else {
      request.authToken = null;
    }
    next();
  };

  const checkAuthenticatedFirebase = (request) => new Promise((resolve, reject) => {
    getAuthToken(request, async () => {
      try {
        const { authToken } = request;
        const userInfo = await firebaseAdmin.auth().verifyIdToken(authToken);
        request.authId = userInfo.uid;
        resolve(true);
      } 
      catch (error) {
        reject(false);
      }
    });
  });

  return {
    checkAuthenticatedFirebase: checkAuthenticatedFirebase,
  }
}

module.exports.initialize = initialize; 