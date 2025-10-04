import React from "react";
import './body.css';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div style={styles.navbar}>
      <Link to="/imagetotext" style={styles.link}>Image To Text</Link>
      <Link to="/imageenhancer" style={styles.link}>Image Enhancement</Link>
      <Link to="/jpgtoword" style={styles.link}>Jpg To Word</Link>
      <Link to="/pdftotext" style={styles.link}>Pdf TO Text</Link>
      <Link to="/imagetopdf" style={styles.link}>Image To Pdf</Link>
      <Link to="/WordToPdf" style={styles.link}>Word To Pdf</Link>
    </div>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    padding: "10px",
    backgroundColor: "white",
  },
  link: {
    backgroundColor: "#344b9d",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "10px",
    fontSize: "14px",
    textDecoration: "none",
    textAlign: "center",
  },
};

export default Navbar;
