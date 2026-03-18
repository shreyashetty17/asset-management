const { jsPDF } = require("jspdf");

const generatePDFBuffer = (data) => {
  const doc = new jsPDF();

  let y = 20; // vertical position

  // ✅ TITLE
  doc.setFontSize(16);
  doc.text("System Report", 20, y);

  y += 15;

  doc.setFontSize(12);

  // ✅ MAIN DATA
  doc.text(`Total Assets: ${data.assets}`, 20, y); y += 10;
  doc.text(`Total Licenses: ${data.total}`, 20, y); y += 10;
  doc.text(`Active Licenses: ${data.active}`, 20, y); y += 10;
  doc.text(`Expired Licenses: ${data.expired}`, 20, y); y += 10;
  doc.text(`Expiring Soon: ${data.expiring}`, 20, y); y += 10;
  doc.text(`License Health: ${data.health}%`, 20, y); y += 10;

  // ✅ DATE
  doc.text(`Generated On: ${new Date().toLocaleDateString()}`, 20, y);
  y += 15;

  // ✅ TOP CATEGORY
  doc.text(`Most Used Asset Category: ${data.topCategory}`, 20, y);
  y += 15;

  // ✅ CATEGORY SUMMARY
  doc.text("Asset Category Summary:", 20, y);
  y += 10;

  Object.entries(data.categorySummary).forEach(([key, val]) => {
    doc.text(`${key}: ${val}`, 25, y);
    y += 8;
  });

  y += 10;

  // ✅ EXPIRING LICENSE LIST
  doc.text("Expiring Soon Licenses:", 20, y);
  y += 10;

  if (data.expiringList.length === 0) {
    doc.text("None", 25, y);
  } else {
    data.expiringList.forEach((name) => {
      doc.text(`- ${name}`, 25, y);
      y += 8;
    });
  }

  // ✅ RETURN BUFFER (VERY IMPORTANT)
  return doc.output("arraybuffer");
};

module.exports = { generatePDFBuffer };