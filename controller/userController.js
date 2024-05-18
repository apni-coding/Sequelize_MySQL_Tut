const { Op } = require("sequelize");
const { sequelize } = require("../config/dbConnect");
const { UserModel } = require("../model/userModel");

const testFunction = async (req, res) => {
    //Filter query (SELECT * FROM ...... WHERE id=2 AND isActive = true)
    // const data = await UserModel.findAll({
    //     where:{
    //         id:[2,3,5],
    //         // firstName: 'vivek',
    //         isActive: true
    //     }
    // });
    // return res.json(data)

    //Using sequelize operator
    // const data  = await UserModel.findAll({
    //     where:{
    //         // id:{
    //         //     // [Op.eq] : 2
    //         //     // [Op.in] : [2,3,5, 50]
               
    //         // }
    //         [Op.and] : [{id:3}, {isActive: true}]
    //     }
    // });
    // return res.json(data)

    // const updateUser = await UserModel.update(
    //     {
    //         lastName: 'jone',
    //         age: 40
    //     },
    //     {
    //         where:{
    //             id:50
    //         }
    //     }
    // )
    // return res.json(updateUser)

    const deleteData =  await UserModel.destroy({
        where:{
            id:2
        }
    });
    return res.json(deleteData)

}

module.exports = { testFunction }