import {
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#c48755] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">

        {/* ================= TOP GRID ================= */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12">

          {/* CONTACT */}
          <div>
            <h4 className="font-semibold tracking-wide uppercase text-sm mb-6">
              Contact
            </h4>
            <p className="text-sm mb-3">For queries and feedback</p>
            <p className="underline text-sm mb-2">care@shankara.in</p>
            <p className="underline text-sm mb-4">+91 80502 90530</p>

            <h5 className="font-semibold mt-4 mb-2 text-sm">
              Operational Hours
            </h5>
            <p className="text-sm">10 am to 6 pm</p>
            <p className="text-sm">Monday to Saturday</p>
            <p className="text-sm mb-6">except national holidays</p>

            <p className="mb-3 text-sm">Stay in touch with us</p>

            <div className="flex gap-3">
              <div className="w-9 h-9 bg-white/20 flex items-center justify-center rounded">
                <Instagram size={16} />
              </div>
              <div className="w-9 h-9 bg-white/20 flex items-center justify-center rounded">
                <Facebook size={16} />
              </div>
              <div className="w-9 h-9 bg-white/20 flex items-center justify-center rounded">
                <Youtube size={16} />
              </div>
              <div className="w-9 h-9 bg-white/20 flex items-center justify-center rounded">
                <Linkedin size={16} />
              </div>
            </div>
          </div>

          {/* SHOP */}
          <div>
            <h4 className="font-semibold uppercase text-sm mb-6">Shop</h4>
            {[
              "Face Care",
              "Body Care",
              "Hair Care",
              "Lip Care",
              "Wellness",
              "Minis",
              "Gifting",
            ].map((item) => (
              <p key={item} className="text-sm mb-3 hover:underline cursor-pointer">
                {item}
              </p>
            ))}
          </div>

          {/* ABOUT */}
          <div>
            <h4 className="font-semibold uppercase text-sm mb-6">About</h4>
            {[
              "Our Story",
              "Our Process",
              "Discover Ayurveda",
              "About Shankara",
              "Our Philosophy",
              "Our Formulations",
              "Our 5 Step Program",
            ].map((item) => (
              <p key={item} className="text-sm mb-3 hover:underline cursor-pointer">
                {item}
              </p>
            ))}
          </div>

          {/* INFORMATION */}
          <div>
            <h4 className="font-semibold uppercase text-sm mb-6">Information</h4>
            {[
              "Locate Us",
              "Contact Us",
              "FAQs",
              "Privacy Policy",
              "Terms & Conditions",
              "Shipping & Returns",
              "Press & Awards",
            ].map((item) => (
              <p key={item} className="text-sm mb-3 hover:underline cursor-pointer">
                {item}
              </p>
            ))}
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="font-semibold uppercase text-sm mb-6">Quick Links</h4>
            {[
              "Blog",
              "Track Your Order",
              "Corporate Gifting",
              "Exchange For Change",
              "Sustainability",
              "Gift A Smile",
            ].map((item) => (
              <p key={item} className="text-sm mb-3 hover:underline cursor-pointer">
                {item}
              </p>
            ))}
          </div>
        </div>

        {/* ================= COPYRIGHT ================= */}
        <div className="text-center mt-20 text-sm font-semibold tracking-wide">
          © SHANKARA INDIA
        </div>

        {/* ================= AVAILABLE ON ================= */}
        <div className="flex flex-wrap items-center justify-center gap-10 mt-12">
          <p className="font-semibold">Available on:</p>
          <img src="https://cdn.shopify.com/s/files/1/2138/9459/files/Amazone_white_logo.png?v=1767079986" className="h-30" alt="Amazon" />
          <img src="https://cdn.shopify.com/s/files/1/2138/9459/files/Nykaa_white_logo.png?v=1767079987" className="h-30" alt="Nykaa" />
          <img src="https://cdn.shopify.com/s/files/1/2138/9459/files/Firstcry_white_logo.png?v=1767079986" className="h-30" alt="Firstcry" />
          <img src="https://cdn.shopify.com/s/files/1/2138/9459/files/Myntra_white_logo.png?v=1767079986" className="h-30" alt="Myntra" />
          <img src="https://cdn.shopify.com/s/files/1/2138/9459/files/Flipkart_white_logo.png?v=1767079986" className="h-30" alt="Flipkart" />
        </div>

        {/* Divider */}
        <div className="border-t border-white/30 mt-16 pt-8"></div>

        {/* ================= POPULAR SEARCHES ================= */}
        <div>
          <h4 className="font-semibold mb-4">Popular Searches</h4>
          <p className="text-sm leading-7 text-white/90">
            Ayurvedic Skincare Products | Natural Face Care Products | Natural Body Care Products | 
            Ayurvedic Hair Care Products | Lip Care Products | New Arrivals | Skincare Minis | Wellness | 
            Eye Kajal | Lip Butter & Oils | Face Emulsion | Face Oils | Face Moisturizer | Ayurvedic Face Cleansers |
            Natural Face Serums | Face Exfoliator | Face Mists | Eye Cream | Face Masks | Ayurvedic Facial Tools |
            Natural Body Oil | Hand & Feet Creams | Body Moisturizer | Body Mist & Deodorants |
            Body Wash & Bars | Body Scrubs | Specialty | Ayurvedic Body Soaps
          </p>
        </div>

      </div>
    </footer>
  );
}