const express = require("express")
const router = express.Router()

const License = require("../models/License")

// ADD LICENSE
router.post("/", async (req, res) => {

  const { key, software, expiry } = req.body

  try {

    const license = new License({
      key,
      software,
      expiry: new Date(expiry) // ✅ IMPORTANT FIX
    })

    await license.save()

    res.json(license)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }

})


// GET ALL LICENSES
router.get("/", async (req, res) => {

  try {

    const licenses = await License.find()

    res.json(licenses)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }

})


// DELETE LICENSE
router.delete("/:id", async (req, res) => {

  try {

    await License.findByIdAndDelete(req.params.id)

    res.json({ message: "License deleted" })

  } catch (error) {
    res.status(500).json({ error: error.message })
  }

})

module.exports = router