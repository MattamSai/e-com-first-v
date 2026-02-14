import { DataTypes, Model } from "sequelize";

export default (sequelize)=>{
    class OrderModel extends Model{
        static associate(models){
            if(models){
                OrderModel.hasMany(models.OrderItem,{foreignKey:'orderId'})
                OrderModel.belongsTo(models.User,{foreignKey:'userId'})
            }
        }
    }

    OrderModel.init({
        id:{
            type:DataTypes.INTEGER,
            allowNull:false,
            autoIncrement:true,
            primaryKey:true
        },
        orderStatus:{
            type:DataTypes.STRING
        },
        orderQty:{
            type:DataTypes.INTEGER
        },
        orderPrice:{
            type:DataTypes.INTEGER
        },
        isActive:{
            type:DataTypes.INTEGER
        },createdBy:{
            type:DataTypes.INTEGER
        },
        updatedBy:{
            type:DataTypes.INTEGER
        }
    },{
        sequelize,
        timestamps:true,
        modelName:'Order',
        underscored:true,
        tableName:"orders"
    })
    return OrderModel

}
