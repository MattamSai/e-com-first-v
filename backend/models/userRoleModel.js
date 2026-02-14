import { DataTypes, Model } from "sequelize";

export default (sequelize)=>{
    class UserRoleModel extends Model{
        static associate(models){

            if(models){
                UserRoleModel.hasMany(models.User,{foreignKey:'roleId'})
            }
        }
    }

    UserRoleModel.init({
        id:{
            type:DataTypes.INTEGER,
            allowNull:false,
            autoIncrement:true,
            primaryKey:true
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
        timestamps:true,
        modelName:'UserRole',
        underscored:true,
        tableName:"userroles"
    })
    return UserRoleModel
}