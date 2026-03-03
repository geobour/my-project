const sequelize = require("../config/database");
const { DataTypes } = require("sequelize");

const Ad = sequelize.define("Ad", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  areaPlaceId: { type: DataTypes.STRING, allowNull: false },
  areaName: { type: DataTypes.STRING, allowNull: false },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  price: { type: DataTypes.FLOAT },
  type: { type: DataTypes.STRING },
  bedrooms: { type: DataTypes.INTEGER },
  bathrooms: { type: DataTypes.INTEGER },
  levels: { type: DataTypes.INTEGER },
  image: { type: DataTypes.STRING },
  mainText: { type: DataTypes.STRING },
  secondaryText: { type: DataTypes.STRING },
});

module.exports = Ad;
