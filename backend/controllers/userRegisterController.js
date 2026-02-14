import bcrypt from 'bcrypt'
import {User} from '../models/model.js'
import { audit } from '../helpers/auditLogs.js'
import { sequelize } from '../configs/sequelize.js'

export const userRegister=async(req,res)=>{
    const {userName,userEmail,userPassword}= req.body
    if(!userName || !userEmail || !userPassword){
        return res.status(401).send({
            success:false,
            message:"User data not available"
        })
    }
    const hashPassword = await bcrypt.hash(userPassword,10)
    if(!hashPassword){
        return res.status(401).send({
            success:false,
            message:"Failed to hash user password"
        })
    }
    let transaction=null;
    let createUser=null;
    try {
        transaction = await sequelize.transaction()
        createUser = await User.create({userName,userEmail,userPassword:hashPassword,roleId:2},transaction)
        if(!createUser){
            return res.status(401).send({
                success:false,
                message:"Failed to register"
            })
        }
        await audit(createUser.id,"REGISTER",`New user ${createUser.id} is registered`)
        await transaction.commit()
    } catch (error) {
        await transaction.rollback()
    }
    return res.status(200).send({
        message:true,
        data:createUser
    })

}