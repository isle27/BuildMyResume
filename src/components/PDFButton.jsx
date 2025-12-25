import React, { useRef } from "react";
import { Button } from "@mui/material";
import { useReactToPrint } from "react-to-print";
import ResumePreview from "./ResumePreview";

function PDFButton({ data }) {
  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  return (
    <div style={{ marginTop: 20, textAlign: "center" }}>
      <Button variant="contained" color="primary" onClick={handlePrint}>
        Download PDF
      </Button>

      {/* Hidden preview for printing */}
      <div style={{ display: "none" }}>
        <ResumePreview ref={componentRef} data={data} />
      </div>
    </div>
  );
}

export default PDFButton;
