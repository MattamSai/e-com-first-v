import { DataTypes, Model } from "sequelize";

export default (sequelize)=>{
    class OrderItemModel extends Model{
        static associate(models){
            if(models){
                OrderItemModel.belongsTo(models.Product,{foreignKey:'productId'})
                OrderItemModel.belongsTo(models.Order,{foreignKey:'orderId'})
            }
        }
    }

    OrderItemModel.init({
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
            allowNull:false
        },
        quantity:{
            type:DataTypes.INTEGER
        },
        priceAtPurchase:{
            type:DataTypes.INTEGER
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
        modelName:'OrderItem',
        underscored:true,
        tableName:"order_items"
    })

    return OrderItemModel

}