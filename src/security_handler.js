const UserService = require('./services/user_service');

exports.checkIfAuthenticated = async (req, res, next) => {
  try {
    const { uid, authorization } = req.headers;

    const headerToken = authorization.split('Bearer ')[1];
    const isAuthenticated = await UserService.isUserTokenValid(
      uid,
      headerToken
    );

    if (isAuthenticated) {
      next();
    } else {
      res
        .status(401)
        .send({ error: 'You are not authorized to make this request' });
    }
  } catch (err) {
    res.status(400).send({ error: '-' + err });
  }
};
