import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Kajol Bhatia",
    role: "Mrs India 2018",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "I'm impressed with Shankara's products, which are all very luxurious. The Cleanser and its effects are wonderful, and it is a part of my Daily Ritual.",
  },
  {
    name: "Ami Patel",
    role: "Celebrity Stylist",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    text: "I love Ayurvedic products but some oils can often smell medicinal. The Shankara Kumkumadi oil feels so light on my skin and its fragrance simply blew me over.",
  },
  {
    name: "Neha Ahuja",
    role: "Founder, Kaashi Wellness",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    text: "I have been using Kumkumadi Oil in the morning and evening and love how smooth it makes my skin. Prompt delivery and beautiful packaging is a bonus.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-b from-[#f8f6f2] to-[#efeae3]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        
        <h2 className="text-4xl md:text-5xl font-serif font-semibold text-gray-800">
          Luxury & Ayurvedic Skincare
        </h2>
        <p className="mt-4 text-gray-500 text-lg">Testimonials</p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg p-8 border border-gray-200"
            >
              <div className="flex flex-col items-center">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-full object-cover shadow-md"
                />

                <h3 className="mt-4 text-lg font-semibold text-gray-800">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-500">{item.role}</p>

                <p className="mt-6 text-[#b56b3a] italic leading-relaxed">
                  “{item.text}”
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}