import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddAsset() {

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [purchaseDate, setPurchaseDate] = useState("");

  const navigate = useNavigate();

  const submitAsset = async (e) => {

    e.preventDefault();

    try {

      const res = await fetch("http://localhost:5000/api/assets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          category,
          purchaseDate
        })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.msg || "Error adding asset");
        return;
      }

      alert("Asset added successfully");

      navigate("/assets");

    } catch (error) {

      console.error(error);
      alert("Server error. Please try again.");

    }

  };

  return (

    <div>

      <h2>Add Asset</h2>

      <form onSubmit={submitAsset}>

        <input
          type="text"
          placeholder="Asset Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="date"
          value={purchaseDate}
          onChange={(e) => setPurchaseDate(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">Add Asset</button>

      </form>

    </div>

  );
}

export default AddAsset;