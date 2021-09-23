const FirebaseAdmin = require('firebase-admin');
const  Config = require('./config');

exports.initialize = () => FirebaseAdmin.initializeApp({
  credential: FirebaseAdmin.credential.cert(Config.firebase_credential_path),
  databaseURL: "https://scanproduct-9565f.firebaseio.com"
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
      const userInfo = await FirebaseAdmin.auth().verifyIdToken(authToken);
      request.authId = userInfo.uid;
      resolve(true);
    } 
    catch (error) {
      console.error(error);
      reject('You are not authorized to make this request');
    }
};