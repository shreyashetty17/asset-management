const { ChartJSNodeCanvas } = require("chartjs-node-canvas");

const width = 600;
const height = 400;

const chartJSNodeCanvas = new ChartJSNodeCanvas({
  width,
  height,
  backgroundColour: "white" // ✅ important for email visibility
});

const generateChart = async ({ active, expired, expiring }) => {
  const configuration = {
    type: "bar",
    data: {
      labels: ["Active", "Expired", "Expiring"],
      datasets: [
        {
          label: "License Status",
          data: [active, expired, expiring],
          backgroundColor: ["green", "red", "orange"], // ✅ colors added
          borderWidth: 1
        }
      ]
    },
    options: {
      responsive: false,
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            precision: 0 // ✅ no decimals
          }
        }
      }
    }
  };

  return await chartJSNodeCanvas.renderToBuffer(configuration);
};

module.exports = { generateChart };