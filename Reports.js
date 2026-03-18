import { useEffect, useState } from "react"
import jsPDF from "jspdf"

function Reports() {

  const [assets, setAssets] = useState([])
  const [licenses, setLicenses] = useState([])

  useEffect(() => {

    fetch("http://localhost:5000/api/assets", {
      headers: { Authorization: localStorage.getItem("token") }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setAssets(data)
        } else {
          setAssets([])
        }
      })
      .catch(err => console.error(err))

    fetch("http://localhost:5000/api/licenses", {
      headers: { Authorization: localStorage.getItem("token") }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setLicenses(data)
        } else {
          setLicenses([])
        }
      })
      .catch(err => console.error(err))

  }, [])


  const today = new Date()

  // Expired Licenses
  const expiredLicenses = licenses.filter(l => {
    const expiry = new Date(l.Expiry)
    return !isNaN(expiry) && expiry < today
  })

  // Active Licenses
  const activeLicenses = licenses.filter(l => {
    const expiry = new Date(l.Expiry)
    return !isNaN(expiry) && expiry >= today
  })

  // Expiring Soon
  const expiringSoon = licenses.filter(l => {
    const expiry = new Date(l.Expiry)

    if (isNaN(expiry)) return false

    const diffDays =
      (expiry - today) / (1000 * 60 * 60 * 24)

    return diffDays > 0 && diffDays <= 10
  })


  // Asset Category Count
  const categoryCounts = assets.reduce((acc, asset) => {

    const cat = asset.category || "Other"

    acc[cat] = (acc[cat] || 0) + 1

    return acc

  }, {})


  // Most Used Category
  const mostUsedCategory = Object.entries(categoryCounts).sort(
    (a, b) => b[1] - a[1]
  )[0]


  // License Health %
  const licenseHealth =
    licenses.length > 0
      ? ((activeLicenses.length / licenses.length) * 100).toFixed(1)
      : 0


  // PDF Export
  const downloadPDF = () => {

    const doc = new jsPDF()

    doc.text("System Report", 20, 20)

    doc.text(`Total Assets: ${assets.length}`, 20, 40)
    doc.text(`Total Licenses: ${licenses.length}`, 20, 50)
    doc.text(`Active Licenses: ${activeLicenses.length}`, 20, 60)
    doc.text(`Expired Licenses: ${expiredLicenses.length}`, 20, 70)
    doc.text(`Expiring Soon: ${expiringSoon.length}`, 20, 80)
    doc.text(`License Health: ${licenseHealth}%`, 20, 90)
    doc.text(`Generated On: ${today.toLocaleDateString()}`, 20, 100)

    if (mostUsedCategory) {
      doc.text(
        `Most Used Category: ${mostUsedCategory[0]}`,
        20,
        110
      )
    }

    let y = 130

    doc.text("Asset Category Summary:", 20, y)

    Object.entries(categoryCounts).forEach(([cat, count]) => {
      y += 10
      doc.text(`${cat}: ${count}`, 20, y)
    })

    if (expiringSoon.length > 0) {
      y += 20
      doc.text("Expiring Soon Licenses:", 20, y)

      expiringSoon.forEach((l) => {
        y += 10
        doc.text(`${l.Software}`, 20, y)
      })
    }

    doc.save("System_Report.pdf")
  }


  return (

    <div style={{ padding: "20px" }}>

      <h2>System Reports</h2>

      <button
        onClick={downloadPDF}
        style={{
          marginTop: "15px",
          padding: "10px 15px",
          background: "#1976d2",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Download PDF
      </button>


      <div style={{
        marginTop: "20px",
        lineHeight: "2",
        fontSize: "18px"
      }}>

        <p><strong>Total Assets:</strong> {assets.length}</p>

        <p><strong>Total Licenses:</strong> {licenses.length}</p>

        <p style={{ color: "green" }}>
          <strong>Active Licenses:</strong> {activeLicenses.length}
        </p>

        <p style={{ color: "red" }}>
          <strong>Expired Licenses:</strong> {expiredLicenses.length}
        </p>

        <p style={{ color: "orange" }}>
          <strong>Expiring Soon:</strong> {expiringSoon.length}
        </p>

        <p style={{ color: "green" }}>
          <strong>License Health:</strong> {licenseHealth}%
        </p>

        <p>
          <strong>Generated On:</strong> {today.toLocaleDateString()}
        </p>

        {mostUsedCategory && (
          <p>
            <strong>Most Used Asset Category:</strong> {mostUsedCategory[0]}
          </p>
        )}

      </div>


      <h3 style={{ marginTop: "30px" }}>Asset Category Summary</h3>

      <ul>

        {Object.entries(categoryCounts).map(([cat, count]) => (
          <li key={cat}>
            {cat}: {count}
          </li>
        ))}

      </ul>


      {expiringSoon.length > 0 && (
        <>
          <h3 style={{ marginTop: "30px" }}>Expiring Soon Licenses</h3>

          <ul>
            {expiringSoon.map((l, index) => (
              <li key={index}>{l.Software}</li>
            ))}
          </ul>
        </>
      )}

    </div>

  )

}

export default Reports