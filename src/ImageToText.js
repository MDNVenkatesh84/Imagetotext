import React, { useRef, useState } from "react";
import Tesseract from "tesseract.js";
import "./ImageEnhance.css";
import imageicon from "./images/image-icon.png";

const ImageTotext = () => {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [extractedText, setExtractedText] = useState("");

  const handleBrowseClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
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
    if (file) {
      setSelectedFile(file);
    }
  };

  const extractText = () => {
    if (selectedFile) {
      setExtractedText("Extracting text...");
      Tesseract.recognize(
        selectedFile,
        "eng",
        {
          logger: (m) => console.log(m),
        }
      ).then(({ data: { text } }) => {
        setExtractedText(text);
      });
    }
  };

  return (
    <div className="container">
      <h1 className="title">Image to Text Converter</h1>
      <p className="description">
        An online image-to-text converter to extract text from images.
      </p>

      <div
        className={`upload-box ${dragActive ? "drag-active" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <img src={imageicon} alt="Image Icon" className="image-icon" />
        <p className="upload-text">Drop, Upload or Paste image</p>
        <p className="formats">
          Supported formats: JPG, PNG, GIF, JFIF (JPEG), HEIC, PDF
        </p>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        style={{ display: "none" }}
        accept="image/*,application/pdf"
        onChange={handleFileChange}
      />
      <button className="browse-button" onClick={handleBrowseClick}>
        Browse
      </button>

      {selectedFile && (
        <div className="selected-file">
          <p>Selected File: {selectedFile.name}</p>
          <button className="convert-button" onClick={extractText}>Convert</button>
        </div>
      )}

      {extractedText && (
        <div className="extracted-text">
          <h2>Extracted Text:</h2>
          <p>{extractedText}</p>
        </div>
      )}
    </div>
  );
};

export default ImageTotext;
