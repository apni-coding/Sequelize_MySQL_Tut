const { UserModel } = require("../model/userModel");

const insert = async (req, res)=>{
    // const data = UserModel.build({name:'vivek'});
    // console.log(data.name);
    // await data.save()
    // const data  = await UserModel.create({name:'vikash', favoriteColor:'red'});;
    // console.log(data.toJSON());

    const data  = await UserModel.create({name:'vikash', age:40, cash:1000});
    // await data.increment('age',{by:5});
    // await data.increment('cash', {by:100})
    await data.increment({
        age:7,
        cash:500
    })



    // data.age = 40;
    // data.favoriteColor = 'yellow';
    // await data.save({fields:['age', 'name']})
    // console.log(data.favoriteColor)





    // data.name = 'piyush';
    // data.set({
    //     name:'abc',
    //     favoriteColor:'black' 
    // })
    // await data.save();
    // await data.update({name:'adsflksdlak'});
    // await data.save()
    // await data.destroy();
};

module.exports = {insert}