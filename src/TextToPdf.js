import React, { useState } from "react";
import Button from "./click";
import Textarea from "./Textarea";
import jsPDF from "jspdf";
import "./TextToWord.css";

const TextToPdf = () => {
  const [text, setText] = useState("");

  const generatePdfFile = () => {
    const doc = new jsPDF();
    const lines = text.split('\n');
    let y = 10; // Initial Y position

    lines.forEach((line, index) => {
      if (y > 280) { // Check if near the bottom of the page
        doc.addPage(); // Add a new page
        y = 10; // Reset Y position for the new page
      }
      doc.text(line, 10, y);
      y += 10; // Increment Y position for the next line
    });

    doc.save("document.pdf");
  };

  return (
    <div className="container">
      <h1 className="title">Text to Pdf Converter</h1>
      <p className="description">Type your text below and convert it into a Pdf document.</p>
      
      <div className="textarea-container">
        <Textarea
          className="textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here..."
        />
      </div>
      
      <Button className="convert-button" onClick={generatePdfFile}>
        Convert to Pdf
      </Button>
    </div>
  );
};

export default TextToPdf;