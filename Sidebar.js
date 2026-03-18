import React from "react"
import { Link } from "react-router-dom"

function Sidebar() {

  const sidebarStyle = {
    width: "200px",
    height: "100vh",
    backgroundColor: "#f8f9fa",
    padding: "20px",
    boxSizing: "border-box"
  }

  const linkStyle = {
    display: "block",
    textDecoration: "none",
    color: "#333",
    fontWeight: "bold",
    padding: "10px 15px",
    borderRadius: "5px",
    marginBottom: "10px"
  }

  const linkHoverStyle = {
    backgroundColor: "#e2e6ea",
    color: "#007bff"
  }

  const handleMouseOver = (e) => {
    Object.assign(e.target.style, linkHoverStyle)
  }

  const handleMouseOut = (e) => {
    Object.assign(e.target.style, linkStyle)
  }

  return (

    <div style={sidebarStyle}>

      <Link
        to="/dashboard"
        style={linkStyle}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}
      >
        Dashboard
      </Link>

      <Link
        to="/assets"
        style={linkStyle}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}
      >
        Assets
      </Link>

      <Link
        to="/licenses"
        style={linkStyle}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}
      >
        Licenses
      </Link>

      <Link
        to="/reports"
        style={linkStyle}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}
      >
        Reports
      </Link>

    </div>

  )
}

export default Sidebar