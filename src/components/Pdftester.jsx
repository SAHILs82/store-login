import React, { useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const PdfTester = () => {
  const [pdfUrl, setPdfUrl] = useState(null);

  const handleGeneratePdf = () => {
    const doc = new jsPDF();

    autoTable(doc, {
      head: [["Catalog Name", "Code", "Type"]],
      body: [
        ["Pizza", "PZ001", "Physical"],
        ["Burger", "BG002", "Virtual"],
        ["Pasta", "PT003", "Physical"],
        ["Salad", "SL004", "Virtual"],
        ["Bread", "XL005", "Physical"],
      ],
    });

    doc.save("catalog.pdf");

    // Optional: create a preview URL for display
    const pdfBlob = doc.output("blob");
    const pdfObjectUrl = URL.createObjectURL(pdfBlob);
    setPdfUrl(pdfObjectUrl);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h2>PDF Generator Test</h2>
      <button
        onClick={handleGeneratePdf}
        style={{
          padding: "10px 20px",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Generate PDF
      </button>

      {pdfUrl && (
        <div style={{ marginTop: "1.5rem" }}>
          <iframe
            src={pdfUrl}
            title="PDF Preview"
            width="80%"
            height="500px"
            style={{ border: "1px solid #ccc" }}
          />
        </div>
      )}
    </div>
  );
};

export default PdfTester;
