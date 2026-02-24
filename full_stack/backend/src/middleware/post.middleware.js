const jwt = require("jsonwebtoken");

async function identifyUser(req, res, next) {
  const token = req.cookies.jwtToken;

  if (!token) {
    return res.status(404).json({
      message: "you have not any token ",
    });
  }

  let decoded = null;
  try {
    decoded =  jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({
      message: "you have a invalid token plz try again original token",
    });
  }

  req.user = decoded;
  next();
}

module.exports = identifyUser;
