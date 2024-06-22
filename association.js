const { ProfileModel } = require("./model/profileModel");
const { UserModel } = require("./model/userModel");

//One to one mapping
UserModel.hasOne(ProfileModel, {
    foreignKey: 'userId',
    as: 'profile info'
});

ProfileModel.belongsTo(UserModel, {
    foreignKey: 'userId',
    as: 'user info'
})