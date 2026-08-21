import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const Navbar = () => {
  const navigate=useNavigate()
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

useEffect(() => {
  if (menuOpen) {
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  } else {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  }

  return () => {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  };
}, [menuOpen]);

  return (
    <div className="padd">
      <div className="navbar container">
        <div className="logo">
          <h1>
            <span style={{ color: "red", fontSize: "45px" }}>C</span>
            ar
            <span style={{ color: "red", fontSize: "45px" }}>A</span>
            ge
          </h1>
        </div>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>
            <li>Home</li>
          </a>

          <a href="#contact" onClick={closeMenu}>
            <li>Contact</li>
          </a>

          <a href="#about" onClick={closeMenu}>
            <li>About</li>
          </a>

          <a href="#cars" onClick={closeMenu}>
            <li>Cars</li>
          </a>
        </ul>

        <div className="btn login-btn" onClick={()=>navigate("/login")}>Log-in</div>
      

        <button
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  );
};

export default Navbar;