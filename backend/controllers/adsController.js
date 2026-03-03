const Ad = require("../models/ad");
const asyncHandler = require("../middlewares/asyncHandler");
const AppError = require("../utils/AppError");
exports.getAllAds = asyncHandler(async (req, res) => {
  const ads = await Ad.findAll();
  if (!ads) {
    throw new AppError("Failed to fetch ads from database", 500);
  }
  res
    .status(200)
    .json({ success: true, message: "Ads fetched successfully", data: ads });
});
exports.getAdById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const ad = await Ad.findByPk(id);
  if (!ad) {
    throw new AppError("Ad not found", 404);
  }
  res
    .status(200)
    .json({ success: true, message: "Ad fetched successfully", data: ad });
});
exports.createAd = asyncHandler(async (req, res) => {
  const {
    areaPlaceId,
    areaName,
    title,
    description,
    price,
    type,
    bedrooms,
    bathrooms,
    levels,
  } = req.body;
  if (!areaPlaceId || !title) {
    throw new AppError("areaPlaceId and title are required", 400);
  }
  const ad = await Ad.create({
    areaPlaceId,
    areaName,
    title,
    description,
    price,
    type,
    bedrooms,
    bathrooms,
    levels,
  });
  res
    .status(201)
    .json({ success: true, message: "Ad created successfully", data: ad });
});
exports.updateAd = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const {
    areaPlaceId,
    areaName,
    title,
    description,
    price,
    type,
    bedrooms,
    bathrooms,
    levels,
  } = req.body;
  if (!areaPlaceId || !title || !areaName) {
    throw new AppError("areaPlaceId, areaName and title are required", 400);
  }
  const ad = await Ad.findByPk(id);
  if (!ad) {
    throw new AppError("Ad not found", 404);
  }
  await ad.update({
    areaPlaceId,
    areaName,
    title,
    description,
    price,
    type,
    bedrooms,
    bathrooms,
    levels,
  });
  res
    .status(200)
    .json({ success: true, message: "Ad updated successfully", data: ad });
});
exports.deleteAd = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const ad = await Ad.findByPk(id);
  if (!ad) {
    throw new AppError("Ad not found", 404);
  }
  await ad.destroy();
  res.status(200).json({ success: true, message: "Ad deleted successfully" });
});
