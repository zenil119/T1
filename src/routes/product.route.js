const express = require("express")
const productController = require("../controllers/product.controller")
const authMiddlware = require("../middlwares/auth.middlware")

const router = express.Router()

router.get("/all", authMiddlware, productController.getAllProducts)
router.get("/:id", authMiddlware, productController.getProductById)
router.post("/create", authMiddlware, productController.createProduct)
router.put("/update/:id", authMiddlware, productController.createProduct)
router.patch("/update-stock/:id", authMiddlware, productController.createProduct)
router.delete("/:id", authMiddlware, productController.createProduct)

module.exports = router