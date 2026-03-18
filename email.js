const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,

  auth: {
    user: "shreyashetty17.elogixa@gmail.com",
    pass: "vzbmvusmkgmvxlcc"
  },

  tls: {
    rejectUnauthorized: false   // ✅ FIX FOR YOUR ERROR
  }
});

// ✅ VERIFY
transporter.verify((error, success) => {
  if (error) {
    console.log("❌ Email config error:", error);
  } else {
    console.log("✅ Email server is ready");
  }
});

module.exports = transporter;
