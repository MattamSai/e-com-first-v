import jwt from "jsonwebtoken"
export const authorize = (req,res,next)=>{
    const token = req.headers.authorization.split(" ")
    const verify = jwt.verify(token[1],process.env.SECRET_KEY)
    req.user=verify
        console.log('user',req.user)
    if(verify){
        next()
    }
}