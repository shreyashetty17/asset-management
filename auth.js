const express = require("express")
const router = express.Router()

router.post("/login", (req, res) => {

  const { email, password } = req.body

  if (email === "admin" && password === "admin123") {

    return res.json({
      token: "admin_token_123",
      user: "admin"
    })

  }

  res.status(401).json({
    msg: "Invalid username or password"
  })

})

module.exports = router