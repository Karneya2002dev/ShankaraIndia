import { ChevronLeft, ChevronRight } from "lucide-react";

export default function AwardsSection() {
  return (
    <section className="bg-[#f3f2f1] py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* ================= AWARDS ================= */}
        <h2 className="text-3xl font-serif font-semibold text-gray-800">
          Awards
        </h2>

        <div className="relative mt-12 flex items-center justify-center">

          {/* Left Arrow */}
          <button className="absolute left-0 w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center hover:shadow-lg transition">
            <ChevronLeft size={20} />
          </button>

          {/* Awards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-16 items-center">

            <div className="text-center">
              <img
                src="https://www.shankara.in/cdn/shop/files/Grazia-award-2025_150x150.jpg?v=1758779564"
                alt="Award 1"
                className="mx-auto h-28 object-contain"
              />
              <p className="mt-6 text-sm font-semibold tracking-wide text-gray-700">
                BEST BODY LOTION OF THE YEAR
              </p>
            </div>

            <div className="text-center">
              <img
                src="https://www.shankara.in/cdn/shop/files/Eba_logo_150x150.png?v=1729572568"
                alt="Award 2"
                className="mx-auto h-28 object-contain"
              />
              <p className="mt-6 text-sm font-semibold tracking-wide text-gray-700">
                SERUM OF THE YEAR
              </p>
            </div>

            <div className="text-center">
              <img
                src="https://www.shankara.in/cdn/shop/files/Logo_-_Grazia_Indie_Beauty_Superstars_2024_150x150.png?v=1725276522"
                alt="Award 3"
                className="mx-auto h-28 object-contain"
              />
              <p className="mt-6 text-sm font-semibold tracking-wide text-gray-700">
                BEST HAND CREAM
              </p>
            </div>

            <div className="text-center">
              <img
                src="https://www.shankara.in/cdn/shop/files/Elle-beauty_150x150.jpg?v=1698923121"
                alt="Award 4"
                className="mx-auto h-28 object-contain"
              />
              <p className="mt-6 text-sm font-semibold tracking-wide text-gray-700">
                BEST CONSCIOUS BEAUTY PRODUCT
              </p>
            </div>

          </div>

          {/* Right Arrow */}
          <button className="absolute right-0 w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center hover:shadow-lg transition">
            <ChevronRight size={20} />
          </button>

        </div>

        {/* ================= FEATURED IN ================= */}
        <h2 className="text-3xl font-serif font-semibold text-gray-800 mt-24">
          Featured In
        </h2>

        <div className="relative mt-12 flex items-center justify-center">

          {/* Left Arrow */}
          <button className="absolute left-0 w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center hover:shadow-lg transition">
            <ChevronLeft size={20} />
          </button>

          {/* Logos */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-20 items-center">

            <img src="https://www.shankara.in/cdn/shop/files/vogue_eda017f8-7c59-4b9f-b88a-8337f015d029.png?v=1679661756" alt="Vogue" className="h-12 mx-auto object-contain" />
            <img src="https://www.shankara.in/cdn/shop/files/harper_bazaar.png?v=1679661794" alt="Bazaar" className="h-12 mx-auto object-contain" />
            <img src="https://www.shankara.in/cdn/shop/files/cosmopolitan.png?v=1679661816" alt="Cosmopolitan" className="h-12 mx-auto object-contain" />
            <img src="https://www.shankara.in/cdn/shop/files/elle.png?v=1679661835" alt="Elle" className="h-12 mx-auto object-contain" />

          </div>

          {/* Right Arrow */}
          <button className="absolute right-0 w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center hover:shadow-lg transition">
            <ChevronRight size={20} />
          </button>

        </div>

      </div>
    </section>
  );
}