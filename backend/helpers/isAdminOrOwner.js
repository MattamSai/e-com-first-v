import { User } from "../models/model.js"

export const isAdminOrOwner = async (req,res,next) =>{
    const userId = req.user.id
    const {id} = req.params
    if(!userId){
        return res.status(401).send({
            success:false,
            message:"User is not authorized"
        })
    }
    const user = await User.findOne({where:{id:userId}})
    if(!user){
        return res.status(401).send({
            success:false,
            message:"User ot found"
        })
    }
    if(user.roleId == 1 || userId==id){
        next()
    } else {
         return res.status(403).send({
            success:false,
            message:"not an authorized user"
        })
    }

}