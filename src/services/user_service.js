const Database = require('../../database/models').database1;
const RandomToken = require('rand-token');

const getUserByUId = async (uid) => {
  try {
    const user = await Database.User.findOne({ where: { uid: uid } });

    return user;
  } catch (error) {
    console.error(error.message);
    throw new Error(error);
  }
};

exports.getUserEmailByUId = async (uid) => {
  try {
    const { email } = await getUserByUId(uid);

    return email;
  } catch (error) {
    console.error(error.message);
    throw new Error(error);
  }
};

exports.isUserTokenValid = async (uid, tokenToCheck) => {
  try {
    const { token } = await getUserByUId(uid);

    return tokenToCheck == token;
  } catch (error) {
    console.error(error.message);
    throw new Error(error);
  }
};

exports.clearUserToken = async (uid) => {
  try {
    const user = await getUserByUId(uid);
    user.token = '';
    await user.save();
    console.info(`--> Token cleared for user ${user.email}`);

    return user;
  } catch (error) {
    console.error(error.message);
    throw new Error(error);
  }
};

exports.generateUserToken = async (uid, email) => {
  try {
    const token = RandomToken.generate(16);

    const [user, created] = await Database.User.findOrCreate({
      where: { uid: uid },
      defaults: {
        uid: uid,
        email: email,
        token: token
      }
    });

    if (!created) {
      user.token = token;
      await user.save();
      console.info(`--> Token generated for user ${email}`);
    } else {
      console.info(`--> Token found for user ${email}`);
    }

    return token;
  } catch (error) {
    console.error(error.message);
    throw new Error(error);
  }
};
