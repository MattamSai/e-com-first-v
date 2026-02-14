import {Sequelize} from "sequelize";

export const sequelize = new Sequelize(process.env.DATABASE,process.env.NAME,process.env.PASSWORD,{
    host:process.env.HOST_NAME,
    dialect:'mysql'
})

try {
    await sequelize.authenticate()
    console.log("db connection successfull")
} catch (error) {
    throw new Error(error)
}
