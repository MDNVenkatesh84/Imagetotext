import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./navbar";
import ImageToText from "./ImageToText";
import ImageEnhance from "./ImageEnhance";
import JpgToWord from "./JpgToWord";
import PdfTotext from "./PdgToText";
import ImageToPdf from "./ImageToPdf";
import WordToPdf from "./WordToPdf";
import Button from "./button"
import TextToWord from "./TextToWord";
import TextToPdf from "./TextToPdf";
import ImageTranslator from "./ImageTranslator";
import TextToImage from "./TextToImage";
import PdfToJpg from "./PdfToJpg";
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/imagetotext" element={<ImageToText />} />
        <Route path="/imageenhancer" element={<ImageEnhance />} />
        <Route path="/jpgtoword" element={<JpgToWord />} />
        <Route path="/pdftotext" element={<PdfTotext/>} />
        <Route path="/imagetopdf" element={<ImageToPdf/>} />
        <Route path="/wordtopdf" element={<WordToPdf/>} />
        <Route path="/texttoword" element={<TextToWord/>} />
        <Route path="/texttopdf" element={<TextToPdf/>} />
        <Route path="/imagetranslator" element={<ImageTranslator/>} />
        <Route path="/texttoimage" element={<TextToImage/>} />
        <Route path="/pdftojpg" element={<PdfToJpg/>}/>
      </Routes>
      <Button/>
    </Router>
  );
}

export default App;
