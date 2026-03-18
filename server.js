const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

// MongoDB
const connectDB = require("./config/db");

// CRON
const cron = require("node-cron");

// ✅ EMAIL SERVICES
const { checkExpiringLicenses } = require("./services/licenseChecker");
const { sendWeeklyReport } = require("./services/weeklyReport");

// Routes
const assetRoutes = require("./routes/assets");
const licenseRoutes = require("./routes/licenses");
const userRoutes = require("./routes/users");

const app = express();

// =====================================================
// ✅ MIDDLEWARE
// =====================================================
app.use(cors({
  origin: "*",   // ✅ allow frontend access
}));
app.use(express.json());

// =====================================================
// ✅ DATABASE
// =====================================================
connectDB();


// =====================================================
// ✅ LOGIN ROUTE (FIXED WITH REAL TOKEN)
// =====================================================
app.post("/api/auth/login", async (req, res) => {

  const { email, password } = req.body;

  // ✅ SIMPLE LOGIN (you can change later)
  if (email === "admin" && password === "admin123") {

    // ✅ CREATE REAL JWT TOKEN
    const token = jwt.sign(
      { email },
      "your_jwt_secret",
      { expiresIn: "1d" }
    );

    // 🔥 SEND EMAIL AFTER LOGIN (optional)
    try {
      console.log("📨 Sending report after login...");
      await sendWeeklyReport();
    } catch (err) {
      console.error("❌ Email error:", err);
    }

    return res.json({ token });
  }

  res.status(401).json({ msg: "Invalid credentials" });
});


// =====================================================
// ✅ ROUTES (PROTECTED WILL USE TOKEN)
// =====================================================
app.use("/api/assets", assetRoutes);
app.use("/api/licenses", licenseRoutes);
app.use("/api", userRoutes);


// =====================================================
// ✅ SIMPLE EMAIL TEST
// =====================================================
app.get("/simple-test", async (req, res) => {
  try {
    const transporter = require("./config/email");

    const info = await transporter.sendMail({
      from: `"Asset System" <shreyashetty17.elogixa@gmail.com>`,
      to: "shreyashetty2803@gmail.com",
      subject: "TEST EMAIL",
      text: "Hello, your email system is working!"
    });

    console.log("📧 Message ID:", info.messageId);

    res.send("✅ Simple email sent");

  } catch (err) {
    console.error("❌ Simple email error:", err);
    res.status(500).send("❌ Failed to send email");
  }
});


// =====================================================
// ✅ FULL REPORT TEST
// =====================================================
app.get("/test-email", async (req, res) => {
  try {
    await sendWeeklyReport();
    res.send("✅ Weekly report sent!");
  } catch (err) {
    console.error("❌ Weekly report error:", err);
    res.status(500).send("❌ Email failed");
  }
});


// =====================================================
// ⏰ CRON JOBS
// =====================================================

// DAILY CHECK
cron.schedule("0 9 * * *", () => {
  console.log("🔍 Checking license expiry...");
  checkExpiringLicenses();
});

// MONDAY REPORT
cron.schedule("0 11 * * 1", () => {
  console.log("📊 Sending Monday report...");
  sendWeeklyReport();
});

// FRIDAY REPORT
cron.schedule("0 11 * * 5", () => {
  console.log("📊 Sending Friday report...");
  sendWeeklyReport();
});


// =====================================================
// 🚀 SERVER
// =====================================================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});