import { DataTypes, Model } from "sequelize";

export default (sequelize)=>{
    class ProductModel extends Model{
        static associate(models){
            if(models){
                ProductModel.hasMany(models.OrderItem,{foreignKey:'productId'})
                ProductModel.hasMany(models.Category,{foreignKey:'parentId'})
            }
        }
    }
    ProductModel.init({
        id:{
            type:DataTypes.INTEGER,
            allowNull:false,
            autoIncrement:true,
            primaryKey:true
        },
        productName:{
            type:DataTypes.STRING,
        },
        productQty:{
            type:DataTypes.INTEGER,
            validate:{
                min:1
            }
        },
        productPrice:{
            type:DataTypes.INTEGER,
            validate:{
                min:0
            }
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
        modelName:'Product',
        underscored:true,
        tableName:"products"
    })
    return ProductModel
}