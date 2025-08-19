const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");

const Onboarding = sequelize.define("Onboarding", {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  gender: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  weight: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  height: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  age: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  goal: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  experience: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  bmi: {
    type: DataTypes.FLOAT,
    allowNull: false,
  }
});

// user 1 : 1 onboarding
User.hasOne(Onboarding, { foreignKey: "userId", onDelete: "CASCADE" });
Onboarding.belongsTo(User, { foreignKey: "userId" });

module.exports = Onboarding;
