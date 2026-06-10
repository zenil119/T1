const Joi = require("joi")

const productSchema = Joi.object({
    name: Joi.string().min(1).max(50).required(),
    description: Joi.string().optional().allow(null, ""),
    price: Joi.number().min(1).required(),
    stock: Joi.number().min(1)
})

const productFilterSchema = Joi.object({
    page: Joi.number().min(0).required(),
    limit: Joi.number().min(0).required(),
    search: Joi.string().optional(),
    sortBy: Joi.string().optional(),
    sortOrder: Joi.string().optional()
})

module.exports = { productSchema, productFilterSchema }