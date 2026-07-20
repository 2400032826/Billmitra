import { FileText, Users, Truck, Sparkles } from "lucide-react";

function Stats() {
  const stats = [
    {
      value: "10K+",
      label: "Bills Generated",
      icon: <FileText size={28} />,
    },
    {
      value: "2500+",
      label: "Happy Customers",
      icon: <Users size={28} />,
    },
    {
      value: "15+",
      label: "Vehicle Types",
      icon: <Truck size={28} />,
    },
    {
      value: "100%",
      label: "Free to Use",
      icon: <Sparkles size={28} />,
    },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl p-8 sm:p-10 text-center border border-gray-100 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 mx-auto rounded-2xl bg-yellow-100 text-yellow-600 flex items-center justify-center mb-5">
                {stat.icon}
              </div>
              <p className="text-4xl sm:text-5xl font-extrabold text-yellow-500">
                {stat.value}
              </p>
              <p className="mt-3 text-gray-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;