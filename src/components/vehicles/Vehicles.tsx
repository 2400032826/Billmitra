import {
  Tractor,
  Truck,
  Construction,
  Hammer,
  Building2,
  Warehouse,
} from "lucide-react";

function Vehicles() {
  const vehicles = [
    {
      name: "Tractor",
      icon: <Tractor size={36} />,
      color: "bg-green-100 text-green-600",
    },
    {
      name: "JCB",
      icon: <Construction size={36} />,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      name: "Excavator",
      icon: <Hammer size={36} />,
      color: "bg-orange-100 text-orange-600",
    },
    {
      name: "Crane",
      icon: <Building2 size={36} />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      name: "Tipper",
      icon: <Truck size={36} />,
      color: "bg-red-100 text-red-600",
    },
    {
      name: "Dozer",
      icon: <Warehouse size={36} />,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-yellow-50/40">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-yellow-600 font-semibold text-sm uppercase tracking-wider">
            Fleet Coverage
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-3 text-gray-900">
            Supported Vehicles
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Generate billing-ready invoices for every heavy equipment
            category, with automatic hour tracking built in.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-16">
          {vehicles.map((vehicle, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-xl border border-gray-100 hover:border-yellow-300 hover:-translate-y-1.5 transition-all duration-300"
            >
              <div
                className={`w-16 h-16 mx-auto rounded-xl flex items-center justify-center mb-4 ${vehicle.color} group-hover:scale-110 transition-transform duration-300`}
              >
                {vehicle.icon}
              </div>
              <h3 className="font-semibold text-gray-800 text-base">
                {vehicle.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Vehicles;