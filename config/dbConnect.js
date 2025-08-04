const {Sequelize} = require('sequelize');

const sequelize = new Sequelize('world', 'root', 'Admin@123',{
    host:'localhost',
    port: 3306,
    dialect:'mysql',
    pool: {
        max: 5, //up to 5 connections at a time
        min: 2, // keep 2 connections always ready
        acquire: 30000, // wait up to 30s to get a connection
        idle: 10000 //close connection if not used for 10sec
    }
});

const dbConnection = async()=>{
    try {
        await sequelize.authenticate();
        console.log('Db connected')
    } catch (error) {
        console.log(`Unable to connect db`, error)
    }
};

module.exports = {
    dbConnection,
    sequelize
}