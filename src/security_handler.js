const UserService = require('./services/user_service');

exports.checkIfAuthenticated = async (req, res, next) => {
    const uid = req.headers.userid
    const headerToken = req.headers.authorization;
    const isAuthenticated = await UserService.isUserTokenValid(uid, headerToken);
    if (isAuthenticated) {
        next();
    } else {
        res.status(401).send({ error: 'You are not authorized to make this request' });
    }
}