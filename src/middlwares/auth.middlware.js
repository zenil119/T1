const ApiError = require("../utils/error");
const jwt = require("jsonwebtoken")

const authMiddlware = (req, res, next) => {
    try {

        const authHeader = req.headers.authorization;
        console.log(authHeader)

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new ApiError(401, "Invalid token")
        }

        const token = authHeader.split(" ")[1]
        console.log(token)
        const decode = jwt.verify(token, process.env.MY_JWT_SECRET)
        console.log(decode)
        req.user = decode

        next()
    } catch (err) {
        next(new ApiError(401, "Invalid or expire token"))
    }
}

module.exports = authMiddlware