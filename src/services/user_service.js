const User = require('../../database/models').user;

exports.createUser = async (userData) => {
  try {
    const user = await User.create(userData);

    return user;
  } catch (error) {
    throw new Error(error);
  }
};

exports.getUser = async (uid) => {
  try {
    const user = await User.findOne({ where: { uid: uid } });

    return user;
  } catch (error) {
    throw new Error(error);
  }
};
