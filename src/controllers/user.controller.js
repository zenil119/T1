const ApiError = require("../utils/error");
const { registerSchema, loginSchema } = require("../validations/user.validation");
const userService = require("../services/user.service");
const successResponse = require("../utils/response");

const userRegister = async (req, res) => {
    const { error } = registerSchema.validate(req.body);

    if (error) {
        throw new ApiError(400, error.details[0].message);
    }

    const register = await userService.userRegister(req.body)

    return successResponse(res, 200, register, "User Register Successfully")
}

const userLogin = async (req, res) => {
    const { error } = loginSchema.validate(req.body)

    if (error) {
        throw new ApiError(400, error.details[0].message)
    }

    const login = await userService.userLogin(req.body)
    return successResponse(res, 200, login, "User Login Successfully")
}

module.exports = { userRegister, userLogin }