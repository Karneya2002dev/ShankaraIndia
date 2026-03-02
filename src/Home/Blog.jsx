import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const categories = [
  {
    id: 1,
    title: "The Difference Between Dry ",
    desc: "As I was growing up, I always believed I had dry skin; the tightness, the flakiness, and the dull look all pointed in that direction...",
    date: "December 3, 2025",
    img: "https://www.shankara.in/cdn/shop/articles/Blog_e95d7695-59a6-4e69-bc1b-1bb3b4075716_600x.jpg?v=1764912005",
  },
  {
    id: 2,
    title: "Face Oil & Specialty",
    desc: "Result oriented Specialty products for skin tone & blemishes.",
    date: "December 1, 2025",
    img: "https://www.shankara.in/cdn/shop/articles/Nalapamaradi_Oil_2503a612-e031-4f2b-93b2-294d8ecc1edb_600x.png?v=1764736439",
  },
  {
    id: 3,
    title: "Facial Cleansers",
    desc: "Cleansers target specific skin conditions with pH balanced.",
    date: "November 28, 2025",
    img: "https://www.shankara.in/cdn/shop/articles/1920X800_fd262e91-cf36-4bf8-a99b-3c1ea62e13bf_600x.png?v=1762332468",
  },
  {
    id: 4,
    title: "Facial Cleansers",
    desc: "Cleansers target specific skin conditions with pH balanced.",
    date: "November 28, 2025",
    img: "https://www.shankara.in/cdn/shop/articles/1920X800_fd262e91-cf36-4bf8-a99b-3c1ea62e13bf_600x.png?v=1762332468",
  },
];

export default function Blog() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = 320; // smaller scroll distance

    if (direction === "left") {
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-[#e4c8a8] px-6 relative">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-3xl md:text-4xl font-serif text-[#2d3e50] mb-14">
          Our Blog
        </h2>

        <div className="relative">

          {/* Left Arrow */}
          <button
            onClick={() => scroll("left")}
            className="absolute -left-4 top-1/2 -translate-y-1/2 bg-white shadow-md rounded-full p-2 z-10 hover:bg-gray-100 transition"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Scroll Container */}
          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto scrollbar-hide scroll-smooth px-10"
          >
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="min-w-[280px] max-w-[280px] flex-shrink-0 group"
              >
                {/* Card */}
                <div className="bg-white shadow-md overflow-hidden">

                  {/* Image */}
                  <div className="overflow-hidden">
                    <img
                      src={cat.img}
                      alt={cat.title}
                      className="w-full h-[240px] object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="px-6 py-8 text-center">

                    <p className="text-sm text-gray-500 mb-4">
                      {cat.date}
                    </p>

                    <h3 className="text-xl font-serif text-[#c08457] mb-5 leading-snug">
                      {cat.title}
                    </h3>

                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                      {cat.desc}
                    </p>

                    <button className="text-[#2d3e50] underline tracking-wide text-sm hover:text-[#c08457] transition">
                      READ MORE
                    </button>

                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scroll("right")}
            className="absolute -right-4 top-1/2 -translate-y-1/2 bg-white shadow-md rounded-full p-2 z-10 hover:bg-gray-100 transition"
          >
            <ChevronRight size={18} />
          </button>

        </div>
      </div>
    </section>
  );
}