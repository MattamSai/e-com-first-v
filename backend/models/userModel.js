import { DataTypes, Model} from "sequelize";

export default (sequelize)=>{
    class UserModel extends Model {
        static associate(models){
            if(models.Audit){
                UserModel.hasMany(models.Audit,{foreignKey:'userId'})
                UserModel.belongsTo(models.UserRole,{foreignKey:'roleId'})
                UserModel.hasMany(models.Order,{foreignKey:'userId'})
            }
        }
    }
    UserModel.init({
        id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            allowNull:false,
            autoIncrement:true
        },
        userName:{
            type:DataTypes.STRING,
            allowNull:false
        },
        userEmail:{
            type:DataTypes.STRING,
            unique:true
        },
        userPassword:{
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
        timestamps:true,
        underscored:true,
        modelName:'User',
        tableName:'users'
    })

    return UserModel
}