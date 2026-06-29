const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {

    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).send("Access Denied");
    }

    try {

        const verified = jwt.verify(token, "mySecretKey");

        req.user = verified;

        next();

    } catch (err) {

        return res.status(401).send("Invalid Token");

    }

}

module.exports = verifyToken;