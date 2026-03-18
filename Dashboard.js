import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

function Dashboard() {

  const [assets, setAssets] = useState([]);
  const [licenses, setLicenses] = useState([]);
  const [activeLicenses, setActiveLicenses] = useState(0);
  const [expiredLicenses, setExpiredLicenses] = useState(0);
  const [expiringSoon, setExpiringSoon] = useState(0);

  // 🔴 CHANGE THIS
  const BASE_URL = "https://your-backend-url.onrender.com";

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login again");
      window.location.href = "/";
      return;
    }

    // ==========================
    // FETCH ASSETS
    // ==========================
    fetch(`${BASE_URL}/api/assets`, {
      headers: {
        Authorization: `Bearer ${token}`   // ✅ FIXED
      }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setAssets(data);
        } else {
          setAssets([]);
        }
      })
      .catch(err => console.error("Asset error:", err));

    // ==========================
    // FETCH LICENSES
    // ==========================
    fetch(`${BASE_URL}/api/licenses`, {
      headers: {
        Authorization: `Bearer ${token}`   // ✅ FIXED
      }
    })
      .then(res => res.json())
      .then(data => {

        if (Array.isArray(data)) {

          setLicenses(data);

          const today = new Date();

          // ✅ ACTIVE
          const active = data.filter(l =>
            l.expiry && new Date(l.expiry) >= today
          ).length;

          // ✅ EXPIRED
          const expired = data.filter(l =>
            l.expiry && new Date(l.expiry) < today
          ).length;

          // ✅ EXPIRING SOON
          const expiring = data.filter(l => {
            if (!l.expiry) return false;

            const diff =
              (new Date(l.expiry) - today) / (1000 * 60 * 60 * 24);

            return diff > 0 && diff <= 10;
          }).length;

          setActiveLicenses(active);
          setExpiredLicenses(expired);
          setExpiringSoon(expiring);

        } else {
          setLicenses([]);
        }

      })
      .catch(err => console.error("License error:", err));

  }, []);


  // ==========================
  // CATEGORY CHART
  // ==========================
  const categoryCounts = assets.reduce((acc, asset) => {
    const cat = asset.category || "Other";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  const assetCategoryData = Object.entries(categoryCounts).map(
    ([key, value]) => ({ name: key, value })
  );


  // ==========================
  // LICENSE CHART
  // ==========================
  const licenseStatusData = [
    { status: "Active", count: activeLicenses, color: "#4CAF50" },
    { status: "Expired", count: expiredLicenses, color: "#F44336" },
    { status: "Expiring Soon", count: expiringSoon, color: "#FFA500" }
  ];


  const COLORS = [
    "#0088FE",
    "#FF8042",
    "#00C49F",
    "#FFBB28",
    "#AA46BE",
    "#FF6666",
    "#33CC99",
    "#9966FF"
  ];


  return (

    <div style={{ display: "flex" }}>

      <Sidebar />

      <div style={{ flex: 1 }}>

        <Navbar />

        <div style={{ padding: "20px" }}>

          <h2>Dashboard</h2>

          {/* ALERT */}
          {expiringSoon > 0 && (
            <div style={{
              background: "#fff3cd",
              color: "#856404",
              padding: "12px",
              marginBottom: "20px",
              borderRadius: "6px",
              border: "1px solid #ffeeba",
              fontWeight: "bold"
            }}>
              ⚠ {expiringSoon} license(s) will expire within 10 days.
            </div>
          )}

          {/* CARDS */}
          <div style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            marginTop: "20px"
          }}>

            <div style={cardStyle}>
              <h3>Total Assets</h3>
              <p>{assets.length}</p>
            </div>

            <div style={cardStyle}>
              <h3>Total Licenses</h3>
              <p>{licenses.length}</p>
            </div>

            <div style={{ ...cardStyle, background: "#4CAF50", color: "white" }}>
              <h3>Active Licenses</h3>
              <p>{activeLicenses}</p>
            </div>

            <div style={{ ...cardStyle, background: "#F44336", color: "white" }}>
              <h3>Expired Licenses</h3>
              <p>{expiredLicenses}</p>
            </div>

          </div>


          {/* CHARTS */}
          <div style={{
            display: "flex",
            gap: "40px",
            marginTop: "40px",
            flexWrap: "wrap"
          }}>

            {/* PIE */}
            <div>
              <h3>Asset Categories</h3>

              <PieChart width={300} height={300}>
                <Pie
                  data={assetCategoryData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {assetCategoryData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </div>


            {/* BAR */}
            <div>
              <h3>License Status</h3>

              <BarChart width={400} height={300} data={licenseStatusData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="status" />
                <YAxis />
                <Tooltip />

                <Bar dataKey="count">
                  {licenseStatusData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Bar>

              </BarChart>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}


// ✅ CARD STYLE
const cardStyle = {
  flex: "1 1 200px",
  padding: "20px",
  background: "#f0f0f0",
  borderRadius: "8px",
  textAlign: "center",
  fontSize: "24px",
  fontWeight: "bold"
};

export default Dashboard;