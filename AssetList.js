import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AssetList() {

  const [assets, setAssets] = useState([]);

  const fetchAssets = async () => {

    const res = await fetch("http://localhost:5000/api/assets");
    const data = await res.json();

    setAssets(data);

  };

  useEffect(() => {
    fetchAssets();
  }, []);

  const deleteAsset = async (id) => {

    await fetch(`http://localhost:5000/api/assets/${id}`, {
      method: "DELETE"
    });

    fetchAssets();

  };

  return (

    <div style={{ padding: "20px" }}>

      <h2>Assets</h2>

      <Link to="/add-asset">
        <button>Add Asset</button>
      </Link>

      <table border="1" width="100%" style={{ marginTop: "20px" }}>

        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Purchase Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {assets.map(asset => (

            <tr key={asset._id}>
              <td>{asset.name}</td>
              <td>{asset.category}</td>
              <td>
                {isNaN(new Date(asset.purchaseDate))
                  ? "Invalid Date"
                  : new Date(asset.purchaseDate).toLocaleDateString()}
              </td>
              <td>
                <button onClick={() => deleteAsset(asset._id)}>
                  Delete
                </button>
              </td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default AssetList;