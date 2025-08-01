const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/dbConnect");

const StudentModel = sequelize.define(
  "Student",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    freezeTableName: true,
    timestamps: true,
  }
);

module.exports = { StudentModel };
