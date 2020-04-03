const jwt = require("express-jwt");
const jwksRsa = require("jwks-rsa");
const crypto = require('crypto');


const initialize = (config) => {
  const securityConfig = config;

  const checkJwt = () => {
    return jwt({
      secret: jwksRsa.expressJwtSecret({
        cache: true,
        rateLimit: true,
        jwksRequestsPerMinute: 5,
        jwksUri: securityConfig.auth0Domain + ".well-known/jwks.json"
      }),

      audience: securityConfig.auth0Audience,
      issuer: securityConfig.auth0Domain,
      algorithm: ["RS256"]
    });
  }

  const getLoggedUser = (request) => {
    return request.user.sub.slice(6, request.user.sub.lenght)
  }

  const isIncomingUserValid = (request) => {
    let user = getLoggedUser(request);
    return securityConfig.validIncomingUsers.includes(user);
  }

  const encrypt = (text) => {
    let cipher = crypto.createCipheriv('aes-256-cbc', securityConfig.key, securityConfig.iv);
    let encrypted = cipher.update(text);
    encrypted = Buffer.concat([encrypted, cipher.final()]);
    return encrypted.toString('hex');
  }

  const decrypt = (text) => {
    let encryptedText = Buffer.from(text, 'hex');
    let decipher = crypto.createDecipheriv('aes-256-cbc', securityConfig.key, securityConfig.iv);
    let decrypted = decipher.update(encryptedText);
    decrypted = Buffer.concat([decrypted, decipher.final()]);
    return decrypted.toString();
  }

  const encryptObject = (obj) => {
    Object.keys(obj).map((key) => {
      if (typeof obj[key] == 'string' && key !== 'id') {
        obj[key] = encrypt(obj[key]);
      }
    });
    return obj;
  }

  const decryptObject = (obj) => {
    Object.keys(obj).map((key) => {
      if (typeof obj[key] == 'string' && key !== 'id') {
        obj[key] = decrypt(obj[key]);
      }
    });
    return obj;
  }

  return {
    checkJwt: checkJwt,
    getLoggedUser: getLoggedUser,
    isIncomingUserValid: isIncomingUserValid,
    encryptObject: encryptObject,
    decryptObject: decryptObject
  }
}

module.exports.initialize = initialize; 