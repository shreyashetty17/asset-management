import React from "react"

function Navbar() {
  return (
    <nav
      style={{
        height: "60px",
        backgroundColor: "#007bff",
        color: "white",
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        justifyContent: "space-between",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}
    >
      <h2 style={{ margin: 0 }}>ASSET AND LICENSE MANAGEMENT SYSTEM</h2>
      <div>
        <button
          style={{
            padding: "8px 16px",
            border: "none",
            borderRadius: "4px",
            backgroundColor: "white",
            color: "#007bff",
            cursor: "pointer",
            fontWeight: "bold"
          }}
          onClick={() => {
            localStorage.removeItem("token")
            window.location.href = "/" // redirect to login
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar