const UserService = require('./services/user_service');

exports.logAction = async (req, res, next) => {
  const logRequest = async () => {
    try {
      const { uid } = req.headers;
      const email = await UserService.getUserEmailByUId(uid);

      console.info(
        `--> User ${email} attempted to ${req.method} using URL ${
          req.originalUrl
        } with query params ${JSON.stringify(
          req.query
        )} and params ${JSON.stringify(req.params)}`
      );
    } catch (err) {
      console.error(`--> Error logging action: ${err}`);
    }
  };
  res.on('finish', logRequest);

  next();
};
