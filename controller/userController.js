const Joi = require('joi');
const { userSchema } = require('../middleware/userValidate');
const { UserModel } = require('../model/userModel');
const { sequelize } = require('../config/dbConnect');
const { QueryTypes } = require('sequelize');
const { ProfileModel } = require('../model/profileModel');

const createUser = async (req, res) => {
    try {
        const user = await UserModel.create({username: 'vivek'});
        const profile  = await ProfileModel.create({bio: 'Hello, vivek', userId: user.id})
        return res.status(201).json({user, profile});  
    } catch (error) {
        console.error(error);  
        return res.status(500).json({ error: error.message });  
    }
};

const getUsers = async (req, res)=>{
    try {
        const userWithProfile = await UserModel.findAll({
            include : {
                model: ProfileModel, as: 'profile info'
            }
        })
        return res.status(200).json(userWithProfile)
    } catch (error) {
        console.error(error);  
        return res.status(500).json({ error: error.message });
    }
}

const getUserById = async(req, res)=>{
    try {
        const user = await UserModel.findByPk(req.params.id);
        return res.status(200).json(user)
    } catch (error) {
        console.error(error);  
        return res.status(500).json({ error: error.message });
    }
}

const updateUser = async (req, res)=>{
    try {
        const { error } = userSchema.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const user = await UserModel.findByPk(req.params.id);
        if(!user) return res.status(500).json({ error: 'User not found' });

        await user.update(req.body);
        return res.status(200).json({msg: 'User updated'})
    } catch (error) {
        console.error(error);  
        return res.status(500).json({ error: error.message });
    }
}

const deleteUser = async(req, res)=>{
    try {
        const user = await UserModel.findByPk(req.params.id);
        if(!user) return res.status(500).json({ error: 'User not found' });
        await user.destroy();
        return res.status(200).json({msg: 'User deleted'})

    } catch (error) {
        console.error(error);  
        return res.status(500).json({ error: error.message });
    }
}

module.exports = {createUser, getUsers, getUserById, updateUser, deleteUser}