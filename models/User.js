const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define("User", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: 'unique_email', // ตั้งชื่อ index เพื่อกันซ้ำ
    validate: {
      isEmail: { msg: "Invalid email format" }
    }
  },
  
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  profileImage: {
    type: DataTypes.STRING,
    allowNull: true, // รูปไม่บังคับ
  },
});

module.exports = User;
