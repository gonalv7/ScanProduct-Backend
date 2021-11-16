const UserService = require('../services/user_service');
const FirebaseHandler = require('../firebase_handler');

exports.clearUserToken = async (req, res) => {
  try {
    const { uid } = req.headers;
    const user = await UserService.clearUserToken(uid);

    return res.status(201).json({ user });
  } catch (error) {
    return res.status(500).json({ message: error.toString() });
  }
};

exports.generateUserToken = async (req, res) => {
  try {
    await FirebaseHandler.checkAuthenticatedFirebase(req);
    const { uid } = req.headers;
    const email = await FirebaseHandler.getAuthenticatedEmail(req);
    const userToken = await UserService.generateUserToken(uid, email);

    return res.status(201).json({ token: userToken });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
