const mongoose = require("mongoose")

const LicenseSchema = new mongoose.Schema({
  key: String,
  software: String,
  expiry: Date
})

module.exports = mongoose.model("License", LicenseSchema)