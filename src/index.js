require("dotenv").config()
const express = require("express")
const errorMiddleware = require("./middlwares/error.midllware")
require("./config/db")
const mainRoute = require("./routes/index")

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use("/api", mainRoute);
app.use(errorMiddleware);
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`server is running on port : ${PORT}`)
})