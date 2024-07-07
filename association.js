const { PostModel } = require("./model/postModel");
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

//one to many: a user can have many posts
UserModel.hasMany(PostModel, {
    foreignKey: 'userId',
    as: 'posts'
});

PostModel.belongsTo(UserModel,{
    foreignKey: 'userId',
    as: 'user'
})