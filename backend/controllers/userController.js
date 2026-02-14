import { sequelize } from "../configs/sequelize.js"
import { audit } from "../helpers/auditLogs.js"
import {User} from "../models/model.js"
import bcrypt from "bcrypt"
import jwt from 'jsonwebtoken'

class UserController {
    async userLogin (req,res){
        const {userEmail,userPassword}=req.body
        if(!userEmail|| !userPassword){
            return res.status(401).send({
                success:false,
                message:"user data not found"
            })
        }
        let transaction=null;
        try {
            transaction = await sequelize.transaction()
            const user = await User.findOne({where:{userEmail},transaction})
            if(!user){
                return res.status(401).send({
                    success:false,
                    message:"user not found"
                })
            }
            const validatePassword = await bcrypt.compare(userPassword,user.userPassword)
            if(!validatePassword){
                return res.status(401).send({
                    success:false,
                    message:"Incorrect password"
                })
            }
            await audit(user.id,"LOGIN",`User ${user.id} is logged in`)
            await transaction.commit()
            const token = jwt.sign({id:user.id,userEmail},process.env.SECRET_KEY)
            return res.status(200).send({
                success:true,
                data:user,
                token
            })
        } catch (error) {
            await transaction.rollback()
            throw new Error(error)
        }
    }

    async getUser(req,res) {
        console.log('req',req.user)
        const {id}=req.params
        if(!id){
            return res.status(401).send({
                success:false,
                message:'user id not found'
            })
        }
        let transaction=null;
        try {
            transaction = await sequelize.transaction()
            const user = await User.findOne({where:{id:id,isActive:1},transaction})
            if(!user){
                return res.status(401).send({
                    success:false,
                    message:'user not found'
                })
            }
            console.log('user',user)
            await audit(user.id,"GET USER",`User ${user.userEmail} details have been requested`)
            await transaction.commit()
            return res.status(200).send({
                success:true,
                data:user
            })
        } catch (error) {
            await transaction.rollback()
            throw new Error(error)
        }
    }

    async getAllUsers(req,res) {
        let transaction=null;
        try {
            transaction=await sequelize.transaction()
            const users = await User.findAll({where:{isActive:1}})
            if(!users.length){
                return res.status(401).send({
                success:false,
                message:'users not found'
                })
            }
            await audit(req.user.id,"GET USER",`${req.user.userEmail} has requested all users data`)
            await transaction.commit()
            return res.status(200).send({
                success:true,
                data:users
            })
        } catch (error) {
            await transaction.rollback()
            throw new Error(error)
        }
    }

    async updateUser(req,res){
        const {id:userId} = req.params
        const {userName,userEmail} = req.body
        if(!userId){
            return res.status(400).send({
                success:false,
                message:"User id not found"
            })
        }
        const user = await User.findOne({where:{id:userId}})
        if(!user){
            return res.status(400).send({
                success:false,
                message:"User not found"
            })
        }
        let transaction=null;
        try {
            transaction = await sequelize.transaction()
            user.userName=userName
            user.userEmail=userEmail
            await user.save({transaction})
            await audit(req.user.id,"Update",`${req.user.userEmail} has updated ${user.id} details`)
            await transaction.commit()
            return res.status(200).send({
                success:true,
                data:user
            })
        } catch (error) {
            await transaction.rollback()
            throw new Error(error)
        }
    }

    async deleteUser(req,res) {
        const {id}=req.params
        if(!id){
            return res.status(401).send({
                success:false,
                message:'user id not found'
            })
        }
        let transaction=null;
        try {
            transaction= await sequelize.transaction()
            const user = await User.findOne({id:id})
            if(!user){
                return res.status(401).send({
                    success:false,
                    message:'user  not found'
                })
            }
            user.isActive=0
            user.save()
            await audit(req.user.id,"DELETE",`${req.user.userEmail} has deleted ${user.id}`)
            await transaction.commit()
            return res.status(401).send({
                success:true,
                data:user
            })   
        } catch (error) {
            await transaction.rollback()
            throw new Error(error)
        }

    }
}

export default new UserController()
