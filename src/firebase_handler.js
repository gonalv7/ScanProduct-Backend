const FirebaseAdmin = require('firebase-admin');
const Config = require('./config');

exports.initialize = () =>
  FirebaseAdmin.initializeApp({
    credential: FirebaseAdmin.credential.cert(
      Config.security.firebase_credential_path
    ),
    databaseURL: 'https://scanproduct-9565f.firebaseio.com'
  });

exports.checkAuthenticatedFirebase = async (request) => {
  try {
    if (
      request.headers.authorization &&
      request.headers.authorization.split(' ')[0] === 'Bearer'
    ) {
      request.authToken = request.headers.authorization.split(' ')[1];
    } else {
      request.authToken = null;
    }

    const { authToken } = request;
    await FirebaseAdmin.auth().verifyIdToken(authToken);
  } catch (error) {
    console.error(error);
    throw new Error('You are not authorized to make this request');
  }
};
