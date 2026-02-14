import userModel from "./userModel.js";
import roleModel from "./roleModel.js";
import userRoleModel from "./userRoleModel.js";
import productModel from "./productModel.js";
import categoryModel from "./categoryModel.js";
import orderItemModel from "./orderItemModel.js";
import orderModel from "./orderModel.js";
import auditModel from "./auditModel.js";
import { sequelize } from "../configs/sequelize.js";

const factors= [userModel,roleModel,userRoleModel,productModel,categoryModel,orderItemModel,orderModel,auditModel]

let models={}

factors.forEach((factor)=>{
    
    const model=factor(sequelize)
    if(!model.name){
        throw new Error(`Missing name in model ${model.name}`)
    }
    if(models[model.name]){
        throw new Error(`duplicate model name ${model.name}`)
    }
    models[model.name]=model
})

Object.values(models).forEach((model)=>{
    if(model.associate){
        model.associate(models)
    }
})

export default models