require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");
const adRoutes = require("./routes/adRoutes");
const autoCompleteRoutes = require("./routes/autoCompleteRoutes");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/ads", adRoutes);
app.use("/api/autocomplete", autoCompleteRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res
    .status(err.statusCode || 500)
    .json({ success: false, message: err.message });
});

const PORT = process.env.PORT || 5000;
sequelize.sync().then(() => {
  console.log("Database synced!");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
