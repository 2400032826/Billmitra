import { Menu } from "lucide-react";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/60 border-b border-white/20 shadow-sm">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}

        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-xl bg-yellow-500 flex items-center justify-center text-2xl">
            🚜
          </div>

          <div>

            <h2 className="font-bold text-2xl">
              BillMitra
            </h2>

            <p className="text-sm text-gray-500">
              Equipment Billing
            </p>

          </div>

        </div>

        {/* Desktop Menu */}

      

        {/* Right Side */}

        <div className="flex gap-3">

         

          <button className="lg:hidden">
            <Menu />
          </button>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;