import React from "react";
import { Link } from "react-router-dom";
import "./Nav.css";

const Nav = () => {
  return (
    <header className="navbar">
      <div className="logo" >
      <img src="./assets/image/logo.png" className="logo-1"/> Municipal Services AI</div>
      <nav>
        <Link to="/">Home</Link>
        
        <Link to="/register">Register</Link>
       <Link to ="/login">Login</Link>
      </nav>
    </header>
  );
};

export default Nav;
