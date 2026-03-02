export default function Newsletter() {
  return (
    <section
      className="relative w-full py-4 bg-cover bg-center"
      style={{
        backgroundImage: "url('https://www.shankara.in/cdn/shop/files/Ads-banner_c51ed4ea-9bde-44ef-ae01-1c43f1a772df.jpg?v=1718968841&width=1400')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Content */}
      <div className="relative max-w-4xl mx-auto px-6 text-center text-white">
        
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-serif font-semibold">
          Newsletter
        </h2>

        {/* Subtext */}
        <p className="mt-4 text-lg text-gray-200">
          Get updates on our new launches, offers, Ayurvedic skincare tips, and more.
        </p>

        {/* Form */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-center gap-4">
          
          {/* Email Input */}
          <input
            type="email"
            placeholder="E-mail"
            className="w-full md:w-[420px] px-5 py-4 bg-transparent border border-white text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#c2875a]"
          />

          {/* Subscribe Button */}
          <button className="w-full md:w-auto px-10 py-4 bg-[#c2875a] text-white tracking-widest uppercase text-sm font-semibold hover:bg-[#b3764b] transition duration-300">
            Subscribe
          </button>
        </div>

      </div>
    </section>
  );
}