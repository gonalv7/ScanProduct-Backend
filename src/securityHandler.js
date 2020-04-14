const firebaseAdmin = require('firebase-admin');

const initialize = (config) => {

  firebaseAdmin.initializeApp({
    credential: firebaseAdmin.credential.cert(config.firebase_credential_path),
    databaseURL: "https://scanproduct-9565f.firebaseio.com"
  });

  const getAuthToken = (req, res, next) => {
    if (
      req.headers.authorization &&
      req.headers.authorization.split(' ')[0] === 'Bearer'
    ) {
      req.authToken = req.headers.authorization.split(' ')[1];
    } else {
      req.authToken = null;
    }
    next();
  };

  const checkIfAuthenticated = (req, res, next) => {
    getAuthToken(req, res, async () => {
      try {
        const { authToken } = req;
        const userInfo = await firebaseAdmin
          .auth()
          .verifyIdToken(authToken);
        req.authId = userInfo.uid;
        return next();
      } catch (e) {
        return res
          .status(401)
          .send({ error: 'You are not authorized to make this request' });
      }
    });
  };

  return {
    checkIfAuthenticated: checkIfAuthenticated,
  }
}

module.exports.initialize = initialize; 