const transporter = require("../config/email");

// ✅ EMAIL TEMPLATE
const generateEmailTemplate = (data) => {
  return `
  <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px">
    
    <div style="max-width:600px; margin:auto; background:white; border-radius:10px; padding:20px;">
      
      <h2 style="color:#1976d2; text-align:center;">
        📊 Weekly IT Asset Report
      </h2>

      <p>Hi HR,</p>
      <p>Here is your system summary:</p>

      <div style="display:flex; justify-content:space-between; margin-top:20px">
        
        <div style="background:#e8f5e9; padding:10px; border-radius:8px; width:30%; text-align:center">
          <h3 style="margin:0; color:green">${data.active}</h3>
          <p>Active</p>
        </div>

        <div style="background:#fff3e0; padding:10px; border-radius:8px; width:30%; text-align:center">
          <h3 style="margin:0; color:orange">${data.expiring}</h3>
          <p>Expiring</p>
        </div>

        <div style="background:#ffebee; padding:10px; border-radius:8px; width:30%; text-align:center">
          <h3 style="margin:0; color:red">${data.expired}</h3>
          <p>Expired</p>
        </div>

      </div>

      <p><strong>📈 License Health:</strong> ${data.health}%</p>
      <p><strong>📦 Total Assets:</strong> ${data.assets}</p>

      <div style="margin-top:10px; background:#ddd;">
        <div style="width:${data.health}%; background:green; height:8px;"></div>
      </div>

      <div style="margin-top:20px;">
        <p><strong>📊 License Overview:</strong></p>
        <img src="cid:chart1" style="width:100%; max-width:500px;" />
      </div>

      <div style="margin-top:15px;">
        <strong>💡 Insight:</strong> 
        ${
          data.expired > 0
            ? "Some licenses expired. Immediate action needed."
            : data.expiring > 0
            ? "Some licenses expiring soon."
            : "All systems healthy."
        }
      </div>

      <div style="text-align:center; margin-top:20px">
        <a href="https://your-app.vercel.app"
           style="padding:10px 15px; background:#1976d2; color:white; text-decoration:none;">
           View Dashboard
        </a>
      </div>

    </div>
  </div>
  `;
};

// ✅ SEND EMAIL (FIXED FOR MULTIPLE USERS)
const sendEmail = async (to, subject, html, attachments = []) => {
  try {
    const info = await transporter.sendMail({
      from: `"Asset System" <shreyashetty17.elogixa@gmail.com>`,

      // ✅ IMPORTANT FIX
      to: Array.isArray(to) ? to.join(",") : to,

      subject,
      text: "This is your system report",
      html,
      attachments
    });

    console.log("✅ Email sent");
    console.log("📧 Message ID:", info.messageId);

  } catch (err) {
    console.error("❌ Email error:", err);
  }
};

module.exports = { sendEmail, generateEmailTemplate };