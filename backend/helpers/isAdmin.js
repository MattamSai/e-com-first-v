import { User } from "../models/model.js"

export const isAdmin = async (req,res,next)=>{
    const userId = req.user.id
    if(!userId){
        return res.status(402).send({
            success:false,
            message:"User is not authorized"
        })
    }
    const user = await User.findOne({where:{id:userId}})
    if(!user){
        return res.status(402).send({
            success:false,
            message:"User not found"
        })
    }
    if(user.roleId==1){
        next()
    } else {
        return res.status(403).send({
            success:false,
            message:"not an authorized user"
        })
    }
}