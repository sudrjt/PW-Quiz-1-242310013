import React from "react";

export default function Navbar() {
  return (
    <header>
      <div className="container navbar">
        <div className="logo">Nexus Cybernetics</div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Innovations</a>
          <a href="#about">About Us</a>
          <a href="#contact">Terminal</a>
        </nav>
      </div>
    </header>
  );
}
