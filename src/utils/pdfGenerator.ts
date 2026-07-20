import { toPng } from "html-to-image";
import jsPDF from "jspdf";

export async function downloadInvoicePDF(elementId: string) {
  const element = document.getElementById(elementId);

  if (!element) {
    alert("Invoice not found!");
    return;
  }

  try {
    const dataUrl = await toPng(element, {
      cacheBust: true,
      pixelRatio: 2,
    });

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();

    const imgProps = pdf.getImageProperties(dataUrl);

    const pdfHeight =
      (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(dataUrl, "PNG", 0, 0, pdfWidth, pdfHeight);

    pdf.save("BillMitra-Invoice.pdf");
  } catch (err) {
    console.error(err);
    alert("Failed to generate PDF");
  }
}