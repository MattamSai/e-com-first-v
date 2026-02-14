import { json, TableHints } from "sequelize"
import { Order, OrderItem, Product } from "../models/model.js"
import { sequelize } from "../configs/sequelize.js"
import { audit } from "../helpers/auditLogs.js"

class OrderController {
    async getOrder(req,res) {
        const userId = req.user.id
        let transaction=null
        try {
            transaction = await sequelize.transaction()
            const orders = await Order.findAll({where:{userId}})
            if(!orders){
                return res.status(401).send({
                    success:false,
                    message:"No orders found"
                })
            }
            await audit(req.user.id,"GET ORDERS",`${req.user.id} has requested orders of ${userId}`)
            await transaction.commit()
            return res.status(401).send({
                success:true,
                data:orders
            })
        } catch (error) {
            await transaction.rollback()
            throw new Error(error)
        }
        
    }

    async createOrder(req,res) {
        const userId = req.user.id
        if(!userId){
            return res.status(400).send({
                success:false,
                message:"user id not found"
            })
        }
        const data = req.body
        if(!data){
            return res.status(400).send({
                success:false,
                message:"user id not found"
            })
        }

        let items=data.items
        let transaction=null
        if(typeof items=='string'){
            items=JSON.parse(items)
        }
        try {
            transaction= await sequelize.transaction()
            let products=[]
            let total=0
            for(let i=0;i<items.length;i++){
                let product=await Product.findByPk(items[i].id)
                if(!product.productQty){
                    return res.status(401).send({
                        success:false,
                        message:"Product out of stock"
                    })
                }
                let temp=parseFloat(product.productPrice)
                total = total+temp
                let qty=product.productQty-items[i].quantity
                await Product.update({productQty:qty},{where:{id:product.id}})
                products.push(product)
            }
            const order = await Order.create({userId:req.user.id,orderStatus:"Ordered",orderPrice:total})
            let orderItems=null
            for(let product of products){
            orderItems = await OrderItem.create({
                orderId:order.id,
                productId:product.id,
                quantity:product.productQty,
                priceAtPurchase:product.productPrice
            })
            }
            res.status(200).send({
                success:true,
                data:orderItems
            })
            await audit(req.user.id,"Create Order",`${req.user.id} has placed an order`)
            transaction.commit()
        } catch (error) {
            transaction.rollback()
            throw new Error(error)
        }
        
    }
}

export default new OrderController()