const UserService = require('../services/user_service');
const FirebaseHandler = require('../firebase_handler');

exports.clearUserTokenByUId = async (req, res) => {
  try {
    const { uid } = req.params;
    const user = await UserService.clearUserTokenByUId(uid);

    return res.status(201).json({ user });
  } catch (error) {
    return res.status(500).json({ message: error.toString() });
  }
};

exports.generateUserTokenByUId = async (req, res) => {
  try {
    await FirebaseHandler.checkAuthenticatedFirebase(req);
    const { uid } = req.params;
    const userToken = await UserService.generateUserTokenByUId(uid);

    return res.status(201).json({token: userToken});
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
