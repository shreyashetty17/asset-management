const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({

  username: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  name: String,

  email: String,

  role: {
    type: String,
    default: "Employee"
  }

});

module.exports = mongoose.model("User", UserSchema);