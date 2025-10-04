import React, { useRef, useState } from "react";
import "./JpgToWord.css";
import imageicon from "./images/image-icon.png";
import { Document, Packer, Paragraph, ImageRun } from "docx";
import { saveAs } from "file-saver";

const ImageTotext = () => {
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
      const reader = new FileReader();
      reader.onload = () => {
        setImageData(reader.result);
      };
      reader.readAsDataURL(file);
      setSelectedFile(file.name);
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
      const reader = new FileReader();
      reader.onload = () => {
        setImageData(reader.result);
      };
      reader.readAsDataURL(file);
      setSelectedFile(file.name);
    }
  };

  const generateWordDocument = async () => {
    if (!imageData) return;

    const response = await fetch(imageData);
    const imageBuffer = await response.arrayBuffer();

    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({
              children: [
                new ImageRun({
                  data: imageBuffer,
                  transformation: { width: 500, height: 300 },
                }),
              ],
            }),
          ],
        },
      ],
    });

    Packer.toBlob(doc).then((blob) => {
      saveAs(blob, "image.docx");
    });
  };

  return (
    <div className="container">
      <h1 className="title">JPG to Word Converter</h1>
      <p className="description">An online JPG to Word converter to add images to Word documents.</p>

      <div 
        className={`upload-box ${dragActive ? "drag-active" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <img src={imageicon} alt="Image Icon" className="image-icon" />
        <p className="upload-text">Drop, Upload or Paste image</p>
        <p className="formats">Supported formats: JPG</p>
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
          <button className="convert-button" onClick={generateWordDocument}>Convert to Word</button>
        </div>
      )}
    </div>
  );
};

export default ImageTotext;
