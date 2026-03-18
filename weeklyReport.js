const Asset = require("../models/Asset");
const License = require("../models/License");

const { sendEmail, generateEmailTemplate } = require("./licenseEmailService");
const { generatePDFBuffer } = require("./reportService");
const { generateChart } = require("./chartService");

const sendWeeklyReport = async () => {
  try {
    const assets = await Asset.find();
    const licenses = await License.find();

    const today = new Date();

    // ✅ ACTIVE
    const active = licenses.filter(l =>
      l.expiry && new Date(l.expiry) >= today
    ).length;

    // ✅ EXPIRED
    const expired = licenses.filter(l =>
      l.expiry && new Date(l.expiry) < today
    ).length;

    // ✅ EXPIRING SOON
    const expiringLicenses = licenses.filter(l => {
      if (!l.expiry) return false;

      const diff = (new Date(l.expiry) - today) / (1000 * 60 * 60 * 24);
      return diff > 0 && diff <= 10;
    });

    const expiring = expiringLicenses.length;

    // ✅ HEALTH %
    const health = licenses.length
      ? ((active / licenses.length) * 100).toFixed(1)
      : 0;

    // ✅ CATEGORY SUMMARY
    const categorySummary = {};
    assets.forEach(a => {
      const cat = a.category || "Unknown";
      categorySummary[cat] = (categorySummary[cat] || 0) + 1;
    });

    // ✅ TOP CATEGORY (safe check added)
    const topCategory = Object.keys(categorySummary).length
      ? Object.keys(categorySummary).reduce((a, b) =>
          categorySummary[a] > categorySummary[b] ? a : b
        )
      : "N/A";

    // ✅ EXPIRING LICENSE NAMES (FIXED FIELD)
    const expiringList = expiringLicenses.map(
      l => l.software || "Unknown"
    );

    // ✅ HR EMAILS
    const hrEmails = [
      "shreyashetty17.elogixa@gmail.com",
    ];

    // ✅ EMAIL TEMPLATE
    const html = generateEmailTemplate({
      active,
      expired,
      expiring,
      health,
      assets: assets.length
    });

    // ✅ CHART
    const chartImage = await generateChart({
      active,
      expired,
      expiring
    });

    // ✅ PDF (PASSING ALL DATA + CHART)
    const pdf = await generatePDFBuffer(
      {
        assets: assets.length,
        total: licenses.length,
        active,
        expired,
        expiring,
        health,
        topCategory,
        categorySummary,
        expiringList
      },
      chartImage
    );

    // ✅ SEND EMAIL
    await sendEmail(
      hrEmails,
      "📊 Weekly System Report",
      html,
      [
        {
          filename: "System_Report.pdf",
          content: Buffer.from(pdf)
        },
        {
          filename: "chart.png",
          content: chartImage,
          cid: "chart1"
        }
      ]
    );

    console.log("📊 Weekly report sent successfully");

  } catch (err) {
    console.error("❌ Weekly report error:", err);
  }
};

module.exports = { sendWeeklyReport };