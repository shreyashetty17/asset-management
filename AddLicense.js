import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddLicense() {

  const [key, setKey] = useState("");
  const [software, setSoftware] = useState("");
  const [expiry, setExpiry] = useState("");

  const navigate = useNavigate();

  const submit = async () => {

    if (!key || !software || !expiry) {
      alert("Fill all fields");
      return;
    }

    try {

      const response = await fetch("http://localhost:5000/api/licenses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          key,
          software,
          expiry
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert("License Added Successfully");
        navigate("/licenses");
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (

    <div>

      <h2>Add License</h2>

      <input
        type="text"
        placeholder="License Key"
        value={key}
        onChange={(e) => setKey(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Software Name"
        value={software}
        onChange={(e) => setSoftware(e.target.value)}
      />

      <br /><br />

      <input
        type="date"
        value={expiry}
        onChange={(e) => setExpiry(e.target.value)}
      />

      <br /><br />

      <button onClick={submit}>
        Add License
      </button>

    </div>
  );
}

export default AddLicense;
