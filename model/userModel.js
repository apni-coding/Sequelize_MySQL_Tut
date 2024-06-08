const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/dbConnect");

const UserModel = sequelize.define('user', {
    firstName: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    lastName: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    age: {
        type: DataTypes.INTEGER,
        validate: {
            customValidator(value) {
                if (value === null || value <= 0) {
                    throw new Error("Age can't be less than 0");
                }
            }
        },
    },
    fullName: {
        type: DataTypes.VIRTUAL,
        get() {
            return `${this.firstName} ${this.lastName}`;
        }
    }
}, {
    freezeTableName: true
});

module.exports = { UserModel };
