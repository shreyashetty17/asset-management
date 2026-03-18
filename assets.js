const express = require("express")
const router = express.Router()
const Asset = require("../models/Asset")

// Add Asset
router.post("/", async (req, res) => {
  try {
    const asset = new Asset(req.body)
    await asset.save()
    res.json(asset)
  } catch (error) {
    res.status(500).json(error)
  }
})

// Get All Assets
router.get("/", async (req, res) => {
  try {
    const assets = await Asset.find()
    res.json(assets)
  } catch (error) {
    res.status(500).json(error)
  }
})

// Delete Asset
router.delete("/:id", async (req, res) => {
  try {
    await Asset.findByIdAndDelete(req.params.id)
    res.json({ message: "Asset deleted" })
  } catch (error) {
    res.status(500).json(error)
  }
})

module.exports = router