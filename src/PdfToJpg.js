import * as pdfjsLib from "pdfjs-dist";
import "pdfjs-dist/build/pdf.worker";
import JSZip from "jszip";
import { useState, useRef } from "react";

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/3.9.179/pdf.worker.min.js`;

const PdfToJpg = () => {
  const [pdfFile, setPdfFile] = useState(null);
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleBrowseClick = () => fileInputRef.current.click();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      setPdfFile(file);
      setSelectedFile(file.name);
    } else {
      alert("Please select a valid PDF file.");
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
    if (file && file.type === "application/pdf") {
      setPdfFile(file);
      setSelectedFile(file.name);
    } else {
      alert("Please drop a valid PDF file.");
    }
  };

  const convertToJpg = async () => {
    if (!pdfFile) {
      alert("Please upload a PDF file first!");
      return;
    }

    const reader = new FileReader();
    reader.readAsArrayBuffer(pdfFile);
    reader.onload = async () => {
      const loadingTask = pdfjsLib.getDocument({ data: reader.result });
      const pdf = await loadingTask.promise;
      const zip = new JSZip();

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2 });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({ canvasContext: context, viewport }).promise;

        // Convert canvas to image Blob
        const imgData = canvas.toDataURL("image/jpeg");
        const byteString = atob(imgData.split(",")[1]);
        const arrayBuffer = new ArrayBuffer(byteString.length);
        const uint8Array = new Uint8Array(arrayBuffer);
        for (let j = 0; j < byteString.length; j++) {
          uint8Array[j] = byteString.charCodeAt(j);
        }
        const blob = new Blob([uint8Array], { type: "image/jpeg" });

        zip.file(`page_${i}.jpg`, blob);
      }

      // Download ZIP
      zip.generateAsync({ type: "blob" }).then((content) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(content);
        link.download = "converted_images.zip";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
    };
  };

  return (
    <div className="flex flex-col items-center bg-gray-100 min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-4">PDF to JPG Converter</h1>

      <div
        className={`w-96 h-40 border-2 border-dashed rounded flex items-center justify-center text-center p-4 transition ${
          dragActive ? "bg-blue-100 border-blue-400" : "bg-white border-gray-400"
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleBrowseClick}
        style={{ cursor: "pointer" }}
      >
        <p className="text-gray-600">
          {selectedFile || "Drag & Drop your PDF here, or click to browse"}
        </p>
      </div>

      <input
        type="file"
        accept="application/pdf"
        onChange={handleFileChange}
        ref={fileInputRef}
        className="hidden"
      />

      <button
        onClick={convertToJpg}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded mt-6"
      >
        Convert & Download ZIP
      </button>
    </div>
  );
};

export default PdfToJpg;
