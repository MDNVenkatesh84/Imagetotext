import React, { useRef, useState } from "react";
import Tesseract from "tesseract.js";
import axios from "axios";

const ImageTrasnlator = () => {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [extractedText, setExtractedText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [sourceLanguage, setSourceLanguage] = useState("eng"); // Default: English
  const [targetLanguage, setTargetLanguage] = useState("fr"); // Default: French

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
      setTranslatedText(""); // Clear previous translation

      Tesseract.recognize(selectedFile, sourceLanguage, {
        langPath: "https://raw.githubusercontent.com/tesseract-ocr/tessdata_best/main/",  // Set the correct path
        logger: (m) => console.log(m),
        oem: 1,
        psm: 6,
      })
        .then(({ data: { text } }) => {
          console.log("Extracted Text:", text);
          setExtractedText(text);
          translateText(text, targetLanguage);
        })
        .catch((error) => {
          console.error("OCR Error:", error);
          setExtractedText("Text extraction failed");
        });
    }
  };

  const translateText = async (text, targetLang) => {
    setTranslatedText("Translating...");

    try {
      const response = await axios.get("https://translate.googleapis.com/translate_a/single", {
        params: {
          client: "gtx",
          sl: "auto", // Automatically detect source language
          tl: targetLang, // Target language selected by user
          dt: "t",
          q: text,
        },
      });

      if (response.data && response.data[0]) {
        setTranslatedText(response.data[0][0][0]); // Extract translated text
      } else {
        setTranslatedText("Translation failed");
      }
    } catch (error) {
      console.error("Translation Error:", error);
      setTranslatedText("Translation failed");
    }
  };

  return (
    <div className="container">
      <h1 className="title">Image Translation</h1>
      <p className="description">
        Upload an image to translate it into another language.
      </p>

      <div
        className={`upload-box ${dragActive ? "drag-active" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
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
          <button className="convert-button" onClick={extractText}>
            Convert & Translate
          </button>
        </div>
      )}

      {extractedText && (
        <div className="extracted-text">
          <h2>Extracted Text:</h2>
          <p>{extractedText}</p>
        </div>
      )}

      {translatedText && (
        <div className="translated-text">
          <h2>Translated Text ({targetLanguage.toUpperCase()}):</h2>
          <p>{translatedText}</p>
        </div>
      )}

      <div className="language-selection">
        <label htmlFor="sourceLang">Input Language:</label>
        <select
          id="sourceLang"
          value={sourceLanguage}
          onChange={(e) => setSourceLanguage(e.target.value)}
        >
          <option value="eng">English</option>
          <option value="hin">Hindi</option>
          <option value="fra">French</option>
          <option value="deu">German</option>
          <option value="zho">Chinese</option>
          <option value="spa">Spanish</option>
          <option value="ara">Arabic</option>
          <option value="rus">Russian</option>

        </select>

        <label htmlFor="targetLang">Output Language:</label>
        <select
          id="targetLang"
          value={targetLanguage}
          onChange={(e) => setTargetLanguage(e.target.value)}
        >
          <option value="eng">English</option>
          <option value="fr">French</option>
          <option value="es">Spanish</option>
          <option value="de">German</option>
          <option value="zh-CN">Chinese</option>
          <option value="hi">Hindi</option>
          <option value="ar">Arabic</option>
          <option value="ru">Russian</option>
        </select>
      </div>
    </div>
  );
};

export default ImageTrasnlator;