const pool = require("../config/db")

const findUserByEmail = async (email) => {
    const query = 'select * from users where email = $1'
    const values = [email]

    const { rows } = await pool.query(query, values)
    return rows[0]
}

const register = async (name, email, password) => {
    const query = 'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *'
    const values = [name, email, password]

    const { rows } = await pool.query(query, values)
    return rows[0]
}

module.exports = { findUserByEmail, register }