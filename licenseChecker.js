const License = require("../models/License");
const { sendEmail } = require("./licenseEmailService");

const checkExpiringLicenses = async () => {
  const licenses = await License.find();
  const today = new Date();

  const expiringSoon = licenses.filter(l => {
    const expiry = new Date(l.Expiry);
    const diffDays = (expiry - today) / (1000 * 60 * 60 * 24);
    return diffDays > 0 && diffDays <= 10;
  });

  if (expiringSoon.length > 0) {
    const list = expiringSoon.map(l => `<li>${l.Software}</li>`).join("");

    const html = `
      <h3>⚠ Licenses Expiring Soon</h3>
      <ul>${list}</ul>
    `;

    await sendEmail(
      "hr@example.com",
      "⚠ License Expiry Alert",
      html
    );
  }
};

module.exports = { checkExpiringLicenses };
