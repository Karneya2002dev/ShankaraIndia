import React from 'react'

const OurStory = () => {
  return (
   <section className="bg-[#f5f3f1] py-20">
  <div className="max-w-7xl mx-auto px-6">

    {/* Dosha Cards */}
    <div className="grid md:grid-cols-3 gap-10 mb-16">
      
      {["Vata", "Pitta", "Kapha"].map((item, i) => (
        <div
          key={i}
          className="flex items-center justify-between border border-[#d9743a] px-10 py-8 bg-white"
        >
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 border-2 border-[#d9743a] rounded-full flex items-center justify-center text-[#d9743a] text-2xl">
              {/* Replace with SVG icon */}
              ◎
            </div>
            <h3 className="text-2xl font-semibold text-[#2f3a4a]">
              {item}
            </h3>
          </div>

          <div className="w-12 h-12 border border-[#d9743a] rounded-full flex items-center justify-center text-[#d9743a] text-xl">
            →
          </div>
        </div>
      ))}
    </div>

    {/* Paragraph */}
    <div className="text-center max-w-4xl mx-auto mb-16">
      <p className="text-lg text-[#3e4a59] leading-relaxed">
        Each of us exhibits a unique bio-energy, which is made up of earth,
        water, fire, ether, and air. Take our quiz to find out your Dosha
        and find out which skincare routine is best for you.
      </p>
    </div>

    {/* Our Story Title */}
    <h2 className="text-center text-3xl md:text-4xl font-semibold text-[#2f3a4a] mb-14">
      Our Story
    </h2>

    {/* Story Grid */}
    <div className="grid md:grid-cols-4 gap-10">

      {[
        {
          title: "20+ YEARS OF LEGACY IN AYURVEDA",
          desc: "We take pride in offering authentic wellness solutions that seamlessly blend time-honored Ayurvedic wisdom with modern science.",
          img: "https://www.shankara.in/cdn/shop/files/Aurveda_Legacy_1.avif?v=1765868175&width=500",
        },
        {
          title: "HOLISTIC. PURE. TRANSFORMATIVE.",
          desc: "From being pH-balanced to oxygenated, our rituals are meticulously crafted to bring transformative results to your mind, body and skin.",
          img: "https://www.shankara.in/cdn/shop/files/Holistic-transformed.avif?v=1765868209&width=500",
        },
        {
          title: "MADE BY MEDITATORS",
          desc: "High vibrational music is played during our manufacturing processes and where products are stored, infusing positive energy into the products.",
          img: "https://www.shankara.in/cdn/shop/files/blog_meditation_1.avif?v=1765868208&width=500",
        },
        {
          title: "GIFTING SMILES & BEYOND",
          desc: "We contribute to humanitarian causes supported by the Art of Living and IAVH, spreading smiles and creating a positive impact.",
          img: "https://www.shankara.in/cdn/shop/files/students.avif?v=1765868208&width=500",
        },
      ].map((item, i) => (
        <div key={i} className="text-center">
          
          <div className="mb-6 overflow-hidden">
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-[220px] object-cover"
            />
          </div>

          <h4 className="text-sm tracking-widest font-semibold text-[#2f3a4a] mb-4">
            {item.title}
          </h4>

          <p className="text-[#3e4a59] text-sm leading-relaxed">
            {item.desc}
          </p>

        </div>
      ))}

    </div>

  </div>
</section>
  )
}

export default OurStory