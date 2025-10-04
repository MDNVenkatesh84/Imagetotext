import React from "react";
import { useNavigate } from "react-router-dom";
import "./Button.css";
import { Image, FileText, File, Scan, Languages, ScanIcon, QrCode } from "lucide-react";

const buttons = [
  { text: "Jpg To Word", icon: <Image />, path: "/JpgToWord" },
  { text: "Pdf To Text", icon: <FileText />,path: "/PdfToText" },
  { text: "Pdf To Word", icon: <FileText /> },
  { text: "Text To Pdf", icon: <FileText />,path: "/TextToPdf" },
  { text: "Text To Word", icon: <FileText />,path: "/TextToWord" },
  { text: "Invert Image", icon: <Image /> },
  { text: "Text To Image", icon: <Image />,path:"/TextToImage" },
  { text: "Image To Pdf", icon: <Image />,path: "/ImageToPdf" },
  { text: "Image Translator", icon: <Languages />,path: "/ImageTranslator" },
  { text: "Qr Code Scanner", icon: <Scan /> },
  { text: "Word To Pdf", icon: <FileText /> },
  { text: "Pdf To Jpg", icon: <FileText />,path: "/PdfToJpg" },
  { text: "Merge Pdf", icon: <FileText /> },
  { text: "Jpg To Excel", icon: <FileText /> },
  { text: "Qr Code Generator", icon: <QrCode /> },
  { text: "Image Enhancer", icon: <Image /> },
];

function Button() {
  const navigate = useNavigate();

  return (
    <div className="button-grid">
      {buttons.map((btn, index) => (
        <button key={index} className="grid-button" onClick={() => navigate(btn.path)}>
          <span className="button-icon">{btn.icon}</span>
          <span className="button-text">{btn.text}</span>
        </button>
      ))}
    </div>
  );
}

export default Button;