import InvoicePreview from "../components/bill/InvoicePreview";

function Invoice() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <InvoicePreview />
      </div>
    </div>
  );
}

export default Invoice;