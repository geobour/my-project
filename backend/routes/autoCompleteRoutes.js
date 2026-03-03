const express = require("express");
const router = express.Router();
const autoCompleteController = require("../controllers/autoCompleteCacheController");

router.get("/", autoCompleteController.getAutoComplete);

module.exports = router;
