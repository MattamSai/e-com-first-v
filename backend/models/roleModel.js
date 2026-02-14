import { DataTypes, Model } from "sequelize";

export default (sequelize)=>{
    class RoleModel extends Model{
        static associate(models){
            if(models){
                RoleModel.hasMany(models.User,{foreignKey:'roleId'})
            }
        }
    }
    RoleModel.init({
        id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            allowNull:false,
            primaryKey:true
        },
        role:{
            type:DataTypes.STRING,
            allowNull:false
        },
        isActive:{
            type:DataTypes.INTEGER
        },
        createdBy:{
            type:DataTypes.INTEGER
        },
        updatedBy:{
            type:DataTypes.INTEGER
        }
    },{
        sequelize,
        modelName:'Role',
        underscored:true,
        timestamps:true,
        tableName:'roles'
    })
    return RoleModel
}