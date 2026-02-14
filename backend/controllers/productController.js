import { sequelize } from "../configs/sequelize.js"
import { audit } from "../helpers/auditLogs.js"
import { Product } from "../models/model.js"

class ProductController {
    async getProducts(req,res){
        const userId=req.user.id
        let transaction=null
        try {
            transaction=await sequelize.transaction()
            const products= await Product.findAll({transaction})
            await audit(userId,"GET PRODUCTS",`${userId} has requested for all the products`)
            await transaction.commit()
            return res.status(200).send({
                success:true,
                data:products
            })
        } catch (error) {
            await transaction.rollback()
            throw new Error(error)
        }
    }

    async createProduct(req,res){
        const data = req.body
        let transaction=null
        const {productName,productQty,productPrice}=data
        try {
            transaction = await sequelize.transaction()
            const validate = await Product.findOne({where:{productName},transaction})
            if(validate){
                return res.status(400).send({
                    success:false,
                    message:'Product is already available in store'
                })
            }
            const product = await Product.create({productName,productPrice,productQty},transaction)
            if(!product){
                return res.status(400).send({
                    success:false,
                    message:'Failed to add new Product'
                })
            }
            await audit(req.user.id,"CREATE PRODUCT",`${req.user.id} has added ${product.productName} to store`)
            await transaction.commit()
            return res.status(200).send({
                success:true,
                data:product
            })
        } catch (error) {
            await transaction.rollback()
            throw new Error(error)
        }
    }

    async updateProduct(req,res){
        const data=req.body
        let transaction=null
        if(!data){
            return res.status(401).send({
                success:false,
                message:"No product data found"
            })
        }
        try {
            transaction=await sequelize.transaction()
            const {id,productName,productQty,productPrice}=data
            const productUpdated = await Product.update({productName,productQty,productPrice},{where:{id:id},transaction})
            if(!productUpdated){
                return res.status(401).send({
                    success:false,
                    message:"Failed to update product data"
                })
            }
            await audit(req.user.id,"UPDATE PRODUCT",`${req.user.id} has updated product ${id} data`)
            await transaction.commit()
            return res.status(200).send({
                success:true,
                message:"Product data updated successfully"
            })
        } catch (error) {
            await transaction.rollback()
            throw new Error(error)
        }    
    }
    async deleteProduct(req,res){
        const userId = req.user.id
        const {id}=req.params
        if(!userId || !id){
            return res.status(401).send({
                success:false,
                message:"User or Prodcut Id not found"
            })
        }
        try {
            let transaction=null;
            transaction = await sequelize.transaction()
            const product = await Product.findOne({where:{id},transaction})
            if(!product){
                return res.status(401).send({
                    success:false,
                    message:"Product not found"
                })
            }
            product.isActive=0
            product.save()
            await audit(userId,"DELETE PRODUCT",`${userId} has deleted ${product.id}`)
            await transaction.commit()
            return res.status(200).send({
                success:true,
                data:product
            })
        } catch (error) {
            await transaction.rollback()
            throw new Error(error)
        }
        
    }

}

export default new ProductController()