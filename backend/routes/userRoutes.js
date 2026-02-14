import { Router } from "express"
import { userRegister } from "../controllers/userRegisterController.js"
import userController from "../controllers/userController.js"
import { authorize } from "../helpers/authorize.js"
import { isAdmin } from "../helpers/isAdmin.js"
import { isAdminOrOwner } from "../helpers/isAdminOrOwner.js"

export const userRoutes = Router()

userRoutes.get('/',(req,res)=>{
    res.send("User route is on")
})

userRoutes.get('/getUser/:id',authorize,userController.getUser)
userRoutes.get('/getAllUsers',authorize,isAdmin,userController.getAllUsers)
userRoutes.post('/registerUser',userRegister)
userRoutes.post('/loginUser',userController.userLogin)
userRoutes.post('/updateUser/:id',authorize,isAdminOrOwner,userController.updateUser)
userRoutes.delete('/deleteUser/:id',authorize,isAdminOrOwner,userController.deleteUser)