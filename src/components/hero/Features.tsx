import { Clock3, FileText, Download, Calculator } from "lucide-react";

function Features() {
  const features = [
    {
      icon: <Clock3 size={40} />,
      title: "Automatic Time Calculation",
      desc: "Calculate working hours after deducting break time automatically.",
    },
    {
      icon: <Calculator size={40} />,
      title: "Auto Bill Calculation",
      desc: "Amount is calculated instantly based on hourly rate.",
    },
    {
      icon: <FileText size={40} />,
      title: "Professional Invoice",
      desc: "Generate clean invoices with company and customer details.",
    },
    {
      icon: <Download size={40} />,
      title: "Download PDF",
      desc: "Download or print invoices with one click.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold text-center">
        Why Choose <span className="text-yellow-500">BillMitra?</span>
      </h2>

      <p className="text-center text-gray-500 mt-4">
        Everything you need to generate equipment rental bills in seconds.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-white/60 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white hover:scale-105 transition"
          >
            <div className="text-yellow-500 mb-4">{item.icon}</div>

            <h3 className="text-xl font-bold mb-3">
              {item.title}
            </h3>

            <p className="text-gray-600">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;