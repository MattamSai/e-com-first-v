import { Audit } from "../models/model.js"

export const audit = async(userId,action,description)=>{
    return Audit.create({userId,action,description})
}