import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const categories = [
  {
    id: 1,
    title: "Facial Moisturizers",
    desc: "Moisturizer hydrates the skin, preventing dryness and flakiness",
    img: "https://www.shankara.in/cdn/shop/files/Healthy_Hair.avif?v=1765865851&width=600",
  },
  {
    id: 2,
    title: "Face Oil & Specialty",
    desc: "Result oriented Specialty products for skin tone & blemishes.",
    img: "https://www.shankara.in/cdn/shop/files/Muscles_Joints.avif?v=1765865912&width=600",
  },
  {
    id: 3,
    title: "Facial Cleansers",
    desc: "Cleansers target specific skin conditions with pH balanced.",
    img: "https://www.shankara.in/cdn/shop/files/Rested_Feet1.avif?v=1765865964&width=600",
  },
  {
    id: 4,
    title: "Body Care",
    desc: "Deep nourishment and Ayurvedic body rituals.",
    img: "https://www.shankara.in/cdn/shop/files/Rested_Feet1.avif?v=1765865964&width=600",
  },
  {
    id: 5,
    title: "Hair Care",
    desc: "Holistic hair nourishment inspired by Ayurveda.",
    img: "https://www.shankara.in/cdn/shop/files/Healthy_Hair.avif?v=1765865851&width=600",
  },
];

export default function ShopByCategory() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = 400;

    if (direction === "left") {
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-[#e4c8a8]  px-6 relative">
      <div className="max-w-7xl mx-auto text-center">

        <h2 className="text-3xl md:text-4xl font-serif text-[#2d3e50] mb-14">
          Shop By Wellness Concerns
        </h2>

        {/* Carousel Wrapper */}
        <div className="relative">

          {/* Left Arrow */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-md rounded-full p-3 z-10 hover:bg-gray-100 transition"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Scroll Container */}
          <div
            ref={scrollRef}
            className="flex gap-10 overflow-x-auto scrollbar-hide scroll-smooth px-12"
          >
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="min-w-[340px] flex-shrink-0 group"
              >
                {/* Image */}
                <div className="overflow-hidden">
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="w-full h-[420px] object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="mt-6 text-center">
                  <h3 className="text-xl font-semibold text-[#2d3e50] mb-3">
                    {cat.title}
                  </h3>

                  <p className="text-gray-600 mb-6 px-4">
                    {cat.desc}
                  </p>

                  <button className="bg-[#c08457] hover:bg-[#a76b3f] text-white px-8 py-3 tracking-[3px] text-sm uppercase transition duration-300">
                    View Products
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-md rounded-full p-3 z-10 hover:bg-gray-100 transition"
          >
            <ChevronRight size={20} />
          </button>

        </div>

      </div>
    </section>
  );
}