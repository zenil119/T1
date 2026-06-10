const ApiError = require("../utils/error")
const bcrypt = require("bcrypt")
const userRepository = require("../repositories/user.repository")
const jwt = require("jsonwebtoken")

const userRegister = async (payload) => {
    const { name, email, password } = payload

    const existUser = await userRepository.findUserByEmail(email)

    if (existUser) {
        throw new ApiError(409, "Email already registerd")
    }

    const hashPass = await bcrypt.hash(password, 10)

    const user = await userRepository.register(name, email, hashPass)

    return user
}

const userLogin = async (payload) => {
    const { email, password } = payload

    const existUser = await userRepository.findUserByEmail(email)

    if (!existUser) {
        throw new ApiError(404, "User Not Found! Please Register")
    }

    const matchPassword = await bcrypt.compare(password, existUser.password)

    if (!matchPassword) {
        throw new ApiError(401, "Invalid password!")
    }

    const token = jwt.sign({
        id: existUser.id,
        name: existUser.name,
    }, process.env.MY_JWT_SECRET, { expiresIn: "1d" })

    return {
        user: {
            id: existUser.id,
            name: existUser.name,
            email: existUser.email
        },
        token
    }
}

module.exports = { userRegister, userLogin }