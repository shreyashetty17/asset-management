import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function LicenseList() {
  const [licenses, setLicenses] = useState([]);

  const loadLicenses = () => {
    fetch("http://localhost:5000/api/licenses")
      .then((res) => res.json())
      .then((data) => setLicenses(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadLicenses();
  }, []);

  const deleteLicense = async (id) => {
    await fetch(`http://localhost:5000/api/licenses/${id}`, {
      method: "DELETE",
    });
    loadLicenses();
  };

  return (
    <div>
      <h2>Licenses</h2>

      <Link to="/add-license">
        <button>Add License</button>
      </Link>

      <br />
      <br />

      <table border="1">
        <thead>
          <tr>
            <th>License Key</th>
            <th>Software</th>
            <th>Expiry</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {licenses.map((l) => {
            const today = new Date();

            // ✅ Correct CSV field name
            const expiry = new Date(l["Expiry"]);

            const isValidDate = !isNaN(expiry);

            let status = "Active";
            let color = "green";

            if (isValidDate) {
              const diffDays =
                (expiry - today) / (1000 * 60 * 60 * 24);

              if (expiry < today) {
                status = "Expired";
                color = "red";
              } else if (diffDays <= 10) {
                status = "Expiring Soon";
                color = "orange";
              }
            } else {
              status = "Invalid Date";
              color = "gray";
            }

            return (
              <tr key={l._id}>
                {/* ✅ Correct CSV field name */}
                <td>{l["License Key"]}</td>

                <td>{l["Software"]}</td>

                <td>
                  {isValidDate
                    ? expiry.toLocaleDateString()
                    : "Invalid Date"}
                </td>

                <td style={{ color }}>
                  {status}
                </td>

                <td>
                  <button onClick={() => deleteLicense(l._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default LicenseList;