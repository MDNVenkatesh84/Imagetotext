import React, { useState } from "react";
import Button from "./click";
import Textarea from "./Textarea";
import fileDownload from "js-file-download";
import "./TextToWord.css";

const TextToWord = () => {
  const [text, setText] = useState("");

  const generateWordFile = () => {
    const blob = new Blob([text], { type: "application/msword" });
    fileDownload(blob, "document.doc");
  };

  return (
    <div className="container">
      <h1 className="title">Text to Word Converter</h1>
      <p className="description">Type your text below and convert it into a Word document.</p>
      
      <div className="textarea-container">
        <Textarea
          className="textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here..."
        />
      </div>
      
      <Button className="convert-button" onClick={generateWordFile}>
        Convert to Word
      </Button>
    </div>
  );
};

export default TextToWord;