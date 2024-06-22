const express = require('express');
const { dbConnection, sequelize } = require('./config/dbConnect');
const { router } = require('./routes/route');
const { UserModel } = require('./model/userModel');
require('./association')

const app = express();

app.use(express.json());

app.use('/', router)

sequelize.sync({force: false})
// UserModel.sync({force: false})

app.listen(3000, async()=>{
    console.log('Server is listen at port: 3000')
    await dbConnection()
})