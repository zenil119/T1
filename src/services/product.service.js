const ApiError = require("../utils/error")
const productRepository = require("../repositories/product.repository")

const createProduct = async (payload) => {
    const { name, description = null, price, stock } = payload

    const sameNameProduct = await productRepository.findProductByName(name)
    console.log(sameNameProduct)

    if (sameNameProduct) {
        throw new ApiError(409, "Same name product is already exist")
    }

    const productCreate = await productRepository.createProduct(name, description, price, stock)

    return productCreate
}

const getProductById = async (productId) => {
    const details = await productRepository.getProductById(productId)

    if (!details) {
        throw new ApiError(404, "product not found")
    }

    return details
}

const getAllProducts = async (query) => {
    let {
        page = 1,
        limit = 10,
        search,
        sortBy = "id",
        sortOrder = "desc"
    } = query
    const allowedSortFields = ["name", "price", "stock", "created_at"]
    const allowedSortOrders = ["ASC", "DESC"]

    sortBy = allowedSortFields.includes(sortBy) ? sortBy : "created_at"
    sortOrder = allowedSortOrders.includes(sortOrder?.toUpperCase())
        ? sortOrder.toUpperCase()
        : "DESC"
    const productList = await productRepository.getAllProducts(page, limit, search, sortBy, sortOrder)

    return productList
}

module.exports = { createProduct, getProductById, getAllProducts }