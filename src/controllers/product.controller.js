const ApiError = require("../utils/error")
const successResponse = require("../utils/response")
const { productSchema, productFilterSchema } = require("../validations/product.validation")
const productService = require('../services/product.service')

const createProduct = async (req, res) => {
    const { error } = productSchema.validate(req.body)
    if (error) {
        throw new ApiError(400, error.details[0].message)
    }

    const productCreate = await productService.createProduct(req.body)

    return successResponse(res, 200, productCreate, "Product addded successfully")

}

const getProductById = async (req, res) => {
    if (!req.params.id) {
        throw new ApiError(400, "Product Id is required!")
    }

    const details = await productService.getProductById(req.params.id)

    return successResponse(res, 200, details, "Product details fetch successfully")
}

const getAllProducts = async (req, res) => {
    const { error } = productFilterSchema.validate(req.query)

    if (error) {
        throw new ApiError(400, error.details[0].message)
    }

    const result = await productService.getAllProducts(req.query)

    return successResponse(res, 200, result, "Product list fetch successfully")
}
module.exports = { createProduct, getProductById, getAllProducts }