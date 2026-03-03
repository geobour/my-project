const axios = require("axios");
const AutoCompleteCache = require("../models/autoCompleteCache");
const asyncHandler = require("../middlewares/asyncHandler");
const AppError = require("../utils/AppError");

const TTL = 60 * 1000;

exports.getAutoComplete = asyncHandler(async (req, res) => {
  const { input } = req.query;

  if (!input || input.length < 3) {
    throw new AppError("Input must be at least 3 characters", 400);
  }

  const key = input.toLowerCase();

  const cached = await AutoCompleteCache.findByPk(key);
  if (cached && Date.now() - new Date(cached.created_at).getTime() < TTL) {
    return res.status(200).json({
      success: true,
      message: "Results fetched from cache",
      source: "cache",
      data: cached.response_data,
    });
  }

  if (cached) {
    await AutoCompleteCache.destroy({ where: { input: key } });
  }

  const { data } = await axios.get(process.env.AUTO_COMPLETE_API_URL, {
    params: { input },
  });

  await AutoCompleteCache.upsert({
    input: key,
    response_data: data,
    created_at: new Date(),
  });

  res.status(200).json({
    success: true,
    message: "Results fetched from external API",
    source: "api",
    data,
  });
});
