import { DataTypes, Model } from "sequelize";

export default (sequelize)=>{
    class CategoryModel extends Model{
        static associate(models){
            if(models){
                CategoryModel.hasMany(models.Product,{foreignKey:'categoryId'})
            }
        }
    }
    CategoryModel.init({
        id:{
            type:DataTypes.INTEGER,
            allowNull:false,
            autoIncrement:true,
            primaryKey:true
        },
        categoryName:{
            type:DataTypes.STRING
        },
        parentId:{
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
        modelName:'Category',
        underscored:true,
        tableName:"categories"
    })
    return CategoryModel
}