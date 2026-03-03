const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const AutoCompleteCache = sequelize.define(
  "AutoCompleteCache",
  {
    input: { type: DataTypes.STRING, primaryKey: true },
    response_data: { type: DataTypes.JSON, allowNull: false },
    created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  },
  {
    timestamps: false,
  },
);

module.exports = AutoCompleteCache;
