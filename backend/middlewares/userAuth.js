const jwt = require("jsonwebtoken");

const userAuth = (req, res, next) => {

    const token = req.headers["authorization"].split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "please login"
        });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = {
        name: decoded.name,
        email: decoded.email,
        role: decoded.role
    };

    next();
};

module.exports = userAuth;