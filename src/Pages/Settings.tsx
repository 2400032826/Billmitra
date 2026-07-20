import { useState, useEffect } from "react";

function Settings() {
  const [company, setCompany] = useState({
    companyName: "",
    ownerName: "",
    companyPhone: "",
    gstNumber: "",
    companyAddress: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("company");
    if (saved) {
      setCompany(JSON.parse(saved));
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setCompany({
      ...company,
      [e.target.name]: e.target.value,
    });
  };

  const saveSettings = () => {
    localStorage.setItem("company", JSON.stringify(company));
    alert("Company details saved successfully!");
  };

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">⚙ Company Settings</h1>

      <div className="space-y-4">

        <input
          type="text"
          name="companyName"
          placeholder="Company Name"
          value={company.companyName}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <input
          type="text"
          name="ownerName"
          placeholder="Owner Name"
          value={company.ownerName}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <input
          type="text"
          name="companyPhone"
          placeholder="Phone Number"
          value={company.companyPhone}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <input
          type="text"
          name="gstNumber"
          placeholder="GST Number"
          value={company.gstNumber}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <textarea
          name="companyAddress"
          placeholder="Company Address"
          value={company.companyAddress}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          rows={4}
        />

        <button
          onClick={saveSettings}
          className="bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          Save Settings
        </button>

      </div>
    </div>
  );
}

export default Settings;