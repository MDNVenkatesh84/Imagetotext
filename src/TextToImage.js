import React, { useState, useRef } from "react";
import html2canvas from "html2canvas";
import Textarea from "./Textarea";
import "./TextToImage.css"

const TextToImage = () => {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const textRef = useRef(null);

  const convertToImage = () => {
    if (!text) return alert("Please enter text before converting!");
  
    // Temporarily make the text container visible
    textRef.current.style.opacity = "1";
    textRef.current.style.position = "static";
  
    html2canvas(textRef.current).then((canvas) => {
      const imageUrl = canvas.toDataURL("image/png");
      setImage(imageUrl);
  
      // Hide it again after capturing
      textRef.current.style.opacity = "0";
      textRef.current.style.position = "absolute";
    });
  };
  

  return (
    <div className="container">
      <h1 className="text-2xl font-bold">Text to Image Converter</h1>
      
      <div className="textarea-container">
        <Textarea
          className="textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here..."
        />
      </div>

      <button
        className="convert-button"
        onClick={convertToImage}
      >
        Convert to Image
      </button>

      {/* Hidden Text Box for Image Conversion */}
      <pre
        ref={textRef}
        className="text-container"
      >
        {text}
      </pre>

      {/* Display Generated Image */}
      {image && (
        <div className="mt-4">
          <a href={image} download="text-image.png" className="block mt-2 text-blue-500">
          <button>Download Image</button>
          </a>
        </div>
      )}
    </div>
  );
};

export default TextToImage;
