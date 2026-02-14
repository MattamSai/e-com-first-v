import { Router } from "express"
import orderController from "../controllers/orderController.js"
import { authorize } from "../helpers/authorize.js"

export const orderRoutes = Router()

orderRoutes.get('/',(req,res)=>{
    res.send("Welcome to order Routes")
})

orderRoutes.get('/getOrders',authorize,orderController.getOrder)
orderRoutes.post('/createOrder',authorize,orderController.createOrder)

