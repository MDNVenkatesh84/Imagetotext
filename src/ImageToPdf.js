import React, { useRef, useState } from "react";
import { jsPDF } from "jspdf";
import "./ImageToPdf.css";
import imageicon from "./images/image-icon.png";

const ImageToPdf = () => {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [imageData, setImageData] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleBrowseClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file.name);
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => setImageData(reader.result);
    } else {
      alert("Please upload a valid image file.");
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragActive(false);
    const file = event.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file.name);
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => setImageData(reader.result);
    }
  };

  const convertToPdf = () => {
    if (!imageData) {
      alert("Please select an image first.");
      return;
    }
    const pdf = new jsPDF("p", "mm", "a4");
    pdf.addImage(imageData, "JPEG", 10, 10, 190, 0);
    pdf.save("converted.pdf");
  };

  return (
    <div className="container">
      <h1 className="title">Image to PDF Converter</h1>
      <p className="description">An online Image to PDF converter helps you convert Image to PDF.</p>

      <div 
        className={`upload-box ${dragActive ? "drag-active" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <img src={imageicon} alt="Image Icon" className="image-icon" />
        <p className="upload-text">Drop, Upload or Paste image</p>
        <p className="formats">Supported formats: JPG, PNG, GIF, JFIF (JPEG), HEIC</p>
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        style={{ display: "none" }} 
        accept="image/*" 
        onChange={handleFileChange} 
      />
      <button className="browse-button" onClick={handleBrowseClick}>Browse</button>
      
      {selectedFile && (
        <div className="selected-file">
          <p>Selected File: {selectedFile}</p>
          <button className="convert-button" onClick={convertToPdf}>Convert</button>
        </div>
      )}
    </div>
  );
};

export default ImageToPdf;