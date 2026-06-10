const { Pool } = require("pg")

const pool = new Pool({
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    user: process.env.DB_USER,
    port: process.env.DB_PORT

})

pool.connect()
    .then((client) => {
        console.log("Database connected successfully");
        client.release();
    })
    .catch((err) => {
        console.error("Database connection failed:", err.message);
    });


module.exports = pool