import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [isShrunk, setIsShrunk] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsShrunk(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isShrunk ? 'py-2' : 'py-4'}`}>
      <div className="container">
        <Link className="logo" to="/">START FRAMEWORK</Link>
        <div className="links">
          <NavLink to="/about">ABOUT</NavLink>
          <NavLink to="/portfolio">PORTFOLIO</NavLink>
          <NavLink to="/contact">CONTACT</NavLink>
        </div>
      </div>
    </nav>
  );
}