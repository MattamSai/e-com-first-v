import { Router } from "express";
import productController from "../controllers/productController.js";
import { authorize } from "../helpers/authorize.js";
import { isAdmin } from "../helpers/isAdmin.js";

export const productRoutes = Router()

productRoutes.get("/getProduct",authorize,productController.getProducts)
productRoutes.post("/updateProduct",authorize,isAdmin,productController.updateProduct)
productRoutes.post("/createProduct",authorize,isAdmin,productController.createProduct)
productRoutes.delete("/deleteProduct/:id",authorize,isAdmin,productController.deleteProduct)