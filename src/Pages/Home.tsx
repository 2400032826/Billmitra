import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import Features from "../components/hero/Features";
import Vehicles from "../components/vehicles/Vehicles";
import Stats from "../components/hero/Stats";


function Home() {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();

  const handleSelectLanguage = (lang: string) => {
    localStorage.setItem("language", lang);
    setOpen(false); // ✅ Close modal on selection
  };

  const scrollToFeatures = () => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      
      <main className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-100 flex flex-col justify-between">
        <div>
          {/* Navbar */}
          <Navbar />

          {/* Hero Section */}
          <section className="max-w-7xl mx-auto px-6 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Side */}
              <div>
                <span className="bg-yellow-400 text-black px-4 py-2 rounded-full font-semibold inline-block">
                  🚜 India's Smart Equipment Billing Platform
                </span>

                <h1 className="text-5xl lg:text-6xl font-extrabold mt-6 leading-tight">
                  Generate Heavy Equipment Bills
                  <span className="text-yellow-500"> in Seconds</span>
                </h1>

                <p className="mt-6 text-gray-600 text-lg">
                  Create professional invoices for JCB, Tractor, Excavator,
                  Crane, Dozer, and all rental machines with automatic hour
                  calculation and PDF download.
                </p>

                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => navigate("/create-bill")}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-xl text-lg font-bold shadow-lg transition-all"
                  >
                    Create Bill
                  </button>

                  <button
                    onClick={scrollToFeatures}
                    className="border-2 border-yellow-500 text-yellow-600 hover:bg-yellow-50 px-8 py-4 rounded-xl font-semibold transition-all"
                  >
                    Learn More
                  </button>
                </div>
              </div>

              {/* Right Side */}
              <div className="flex justify-center">
                <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-3xl bg-white/40 backdrop-blur-xl shadow-2xl border border-white flex items-center justify-center text-8xl">
                  🚜
                </div>
              </div>
            </div>
          </section>

          {/* Features, Vehicles & Stats */}
          <div id="features">
            <Features />
          </div>
          <Vehicles />
          <Stats />
        </div>

        {/* Footer moved to bottom */}
        <footer className="text-center py-8 text-gray-500 text-sm border-t border-gray-200/50 mt-12">
          © 2026 BillMitra • Crafted with ❤️ by Venkat
        </footer>
      </main>
    </>
  );
}

export default Home;