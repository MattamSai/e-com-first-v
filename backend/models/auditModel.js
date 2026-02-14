import { DataTypes, Model } from "sequelize";

export default (sequelize)=>{
    class AuditModel extends Model{
        static associate(models){
            if(models.User){
                AuditModel.belongsTo(models.User,{foreignKey:'userId'})
            }
        }
    }
    AuditModel.init({
        id:{
            type:DataTypes.INTEGER,
            allowNull:false,
            autoIncrement:true,
            primaryKey:true
        },
        action:{
            type:DataTypes.STRING
        },
        description:{
            type:DataTypes.STRING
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
        modelName:'Audit',
        underscored:true,
        tableName:"audit_logs"
    })
    return AuditModel
}