const mongoose = require("mongoose")

const AssetSchema = new mongoose.Schema({
  name: String,
  category: String,
  purchaseDate: Date
})

module.exports = mongoose.model("Asset", AssetSchema)