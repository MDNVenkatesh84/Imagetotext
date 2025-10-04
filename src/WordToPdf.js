import React, { useRef, useState } from "react";
import { jsPDF } from "jspdf";
import * as Mammoth from "mammoth";
import { saveAs } from "file-saver";
import "./WordToPdf.css";
import imageicon from "./images/image-icon.png";

const WordToPdf = () => {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [pdfGenerated, setPdfGenerated] = useState(false);

  const handleBrowseClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.name.endsWith(".docx")) {
      setSelectedFile(file);
    } else {
      alert("Please select a valid .docx file");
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
    if (file && file.name.endsWith(".docx")) {
      setSelectedFile(file);
    } else {
      alert("Please select a valid .docx file");
    }
  };

  const convertToPDF = async () => {
    if (!selectedFile) return alert("No file selected!");

    const reader = new FileReader();
    reader.readAsArrayBuffer(selectedFile);
    reader.onload = async (event) => {
      const arrayBuffer = event.target.result;
      const result = await Mammoth.extractRawText({ arrayBuffer });
      generatePDF(result.value);
    };
  };

  const generatePDF = (text) => {
    const doc = new jsPDF();
    const marginLeft = 10;
    const marginTop = 10;
    const maxWidth = 180; // Max width for text wrapping
    const lineHeight = 10;

    const splitText = doc.splitTextToSize(text, maxWidth);
    let y = marginTop;

    splitText.forEach((line) => {
      doc.text(line, marginLeft, y);
      y += lineHeight;
      if (y > 280) { // If text exceeds page height, add new page
        doc.addPage();
        y = marginTop;
      }
    });

    const pdfBlob = doc.output("blob");
    saveAs(pdfBlob, "converted.pdf");
    setPdfGenerated(true);
  };

  return (
    <div className="container">
      <h1 className="title">Word to PDF Converter</h1>
      <p className="description">
        An online Word to PDF converter that converts Word to PDF.
      </p>

      <div 
        className={`upload-box ${dragActive ? "drag-active" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <img src={imageicon} alt="Image Icon" className="image-icon" />
        <p className="upload-text">Drop, Upload or Paste Word file</p>
        <p className="formats">
          Supported formats: .docx (Word Document)
        </p>
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        style={{ display: "none" }} 
        accept=".docx" 
        onChange={handleFileChange} 
      />
      <button className="browse-button" onClick={handleBrowseClick}>Browse</button>
      
      {selectedFile && (
        <div className="selected-file">
          <p>Selected File: {selectedFile.name}</p>
          <button className="convert-button" onClick={convertToPDF}>Convert to PDF</button>
        </div>
      )}

      {pdfGenerated && <p className="success-message">PDF has been generated and downloaded.</p>}
    </div>
  );
};

export default WordToPdf;
