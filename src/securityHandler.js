const jwt = require("express-jwt");
const jwksRsa = require("jwks-rsa");

const initialize = (config) => {
  // const securityConfig = config;

  const checkJwt = () => {
    return jwt({
      secret: jwksRsa.expressJwtSecret({
        cache: true,
        rateLimit: true,
        jwksRequestsPerMinute: 5,
        // jwksUri: securityConfig.auth0Domain + ".well-known/jwks.json"
      }),

      // audience: securityConfig.auth0Audience,
      // issuer: securityConfig.auth0Domain,
      algorithm: ["RS256"]
    });
  }

  // const getLoggedUser = (request) => {
  //   return request.user.sub.slice(6, request.user.sub.lenght)
  // }

  // const isIncomingUserValid = (request) => {
  //   let user = getLoggedUser(request);
  //   return securityConfig.validIncomingUsers.includes(user);
  // }

  return {
    checkJwt: checkJwt,
    // getLoggedUser: getLoggedUser,
    // isIncomingUserValid: isIncomingUserValid
  }
}

module.exports.initialize = initialize; 