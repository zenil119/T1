const Joi = require("joi")

const registerSchema = Joi.object({
    name: Joi.string().trim().required(),
    email: Joi.string().email().lowercase().trim().required(),
    password: Joi.string()
        .min(6)
        .max(20)
        .required()
})

const loginSchema = Joi.object({
    email: Joi.string().email().lowercase().trim().required(),
    password: Joi.string()
        .min(6)
        .max(20)
        .required()
})


module.exports = { registerSchema, loginSchema }