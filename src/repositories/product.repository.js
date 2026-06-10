const pool = require("../config/db")

const findProductByName = async (name) => {
    const query = 'select name from products where name = $1'
    const values = [name]

    const { rows } = await pool.query(query, values)
    return rows[0] || null
}

const createProduct = async (name, description, price, stock) => {
    const query = 'INSERT INTO products (name, description, price, stock) VALUES ($1,$2,$3,$4) RETURNING *'
    const values = [name, description, price, stock]

    const { rows } = await pool.query(query, values)
    return rows[0]
}

const getProductById = async (productId) => {
    const query = "select * from products where id = $1"
    const values = [productId]

    const { rows } = await pool.query(query, values)
    return rows[0] || null
}

const getAllProducts = async (page, limit, search, sortBy, sortOrder) => {
    page = Number(page) || 1
    limit = Number(limit) || 10
    const offset =
        (page - 1) * limit
    let query = `select * from products where 1=1 `
    let values = []

    let count = 1
    if (search) {
        query += `AND name ILIKE $${count}`,
            values.push(`%${search}%`)
        count++
    }

    query += `ORDER BY ${sortBy} ${sortOrder} LIMIT $${count} OFFSET $${count + 1}`
    values.push(limit)
    values.push(offset)
    console.log(query)

    const { rows } = await pool.query(query, values)
    return rows
}

module.exports = { findProductByName, createProduct, getProductById, getAllProducts }