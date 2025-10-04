import React, { useRef, useState } from "react";
import "./PdfToText.css";
import imageicon from "./images/image-icon.png";
import * as pdfjsLib from "pdfjs-dist/build/pdf";
import "pdfjs-dist/build/pdf.worker";

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const PdfToText = () => {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [extractedText, setExtractedText] = useState("");
  const [fileData, setFileData] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleBrowseClick = () => fileInputRef.current.click();

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file.name);
      setFileData(file);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => setDragActive(false);

  const handleDrop = (event) => {
    event.preventDefault();
    setDragActive(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      setSelectedFile(file.name);
      setFileData(file);
    }
  };

  const extractTextFromPDF = async () => {
    if (!fileData) return;
    const reader = new FileReader();
    reader.readAsArrayBuffer(fileData);
    reader.onload = async () => {
      try {
        const pdf = await pdfjsLib.getDocument({ data: reader.result }).promise;
        let extractedText = "";

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          const items = content.items;

          // Sort text by Y-position (descending) and then X-position (ascending)
          items.sort((a, b) => b.transform[5] - a.transform[5] || a.transform[4] - b.transform[4]);

          let lines = [];
          let currentLine = [];
          let lastY = null;
          let lineSpacingThreshold = 8; // Adjust for better grouping

          items.forEach(({ str, transform }) => {
            let y = transform[5]; // Y-position
            let x = transform[4]; // X-position

            if (lastY === null || Math.abs(y - lastY) > lineSpacingThreshold) {
              if (currentLine.length > 0) {
                lines.push([...currentLine]);
              }
              currentLine = [{ x, str }];
            } else {
              currentLine.push({ x, str });
            }
            lastY = y;
          });

          if (currentLine.length > 0) {
            lines.push([...currentLine]);
          }

          // Reconstruct text with accurate spacing
          lines.forEach((line) => {
            line.sort((a, b) => a.x - b.x);
            let formattedLine = "";
            let lastX = line[0].x;

            line.forEach(({ x, str }) => {
              let spaceGap = x - lastX;
              if (spaceGap > 15) formattedLine += " ".repeat(Math.floor(spaceGap / 4)); // Adjust spacing
              formattedLine += str + " ";
              lastX = x + str.length * 5; // Approximate next position
            });

            extractedText += formattedLine.trim() + "\n";
          });
        }

        setExtractedText(extractedText);
      } catch (error) {
        console.error("Error extracting text:", error);
      }
    };
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(extractedText).then(() => {
      alert("Text copied to clipboard!");
    }).catch(err => {
      console.error("Failed to copy text: ", err);
    });
  };

  return (
    <div className="container">
      <h1 className="title">PDF To Text Converter</h1>
      <p className="description">Extract text from PDFs while preserving format.</p>

      <div 
        className={`upload-box ${dragActive ? "drag-active" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <img src={imageicon} alt="Upload Icon" className="image-icon" />
        <p className="upload-text">Drop, Upload, or Paste a PDF</p>
        <p className="formats">Supported formats: PDF</p>
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        style={{ display: "none" }} 
        accept="application/pdf" 
        onChange={handleFileChange} 
      />
      <button className="browse-button" onClick={handleBrowseClick}>Browse</button>
      
      {selectedFile && (
        <div className="selected-file">
          <p>Selected File: {selectedFile}</p>
          <button className="convert-button" onClick={extractTextFromPDF}>Convert</button>
        </div>
      )}

      {extractedText && (
        <div className="extracted-text">
          <h2>Extracted Text:</h2>
          <pre>{extractedText}</pre>
          <button className="copy-button" onClick={copyToClipboard}>Copy Text</button>
        </div>
      )}
    </div>
  );
};

export default PdfToText;
