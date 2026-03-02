import React, { useEffect, useRef, useState } from "react";
import { Heart, Send, Gift, MessageCircle } from "lucide-react";

const productsData = [
  {
    id: 1,
    video: "https://video.gumlet.io/64661d8e673536e1fe9044e2/694e71c0e086c47a8242592f/main.mp4",
    title: "Gheesutrā Face Emulsion",
    price: 2346,
    views: 636,
    likes: 24,
  },
  {
    id: 2,
    video: "https://video.gumlet.io/64661d8e673536e1fe9044e2/691c090dd854cacb98dcf398/main.mp4",
    title: "Kumkumadi Oil",
    price: 4140,
    views: 2300,
    likes: 55,
  },
  {
    id: 3,
    video: "https://video.gumlet.io/64661d8e673536e1fe9044e2/694e71faf1ad267a06677348/main.mp4",
    title: "Gheesutrā Hand and Foot Cream",
    price: 828,
    views: 1600,
    likes: 18,
  },
  {
    id: 4,
    video: "https://video.gumlet.io/64661d8e673536e1fe9044e2/694e71faf1ad267a06677348/main.mp4",
    title: "Gheesutrā Hand and Foot Cream",
    price: 828,
    views: 1600,
    likes: 18,
  },
  {
    id: 5,
    video: "https://video.gumlet.io/64661d8e673536e1fe9044e2/693005ee13db5f24e08b79ee/main.mp4",
    title: "Gheesutrā Hand and Foot Cream",
    price: 828,
    views: 1600,
    likes: 18,
  },
  {
    id: 6,
    video: "https://video.gumlet.io/64661d8e673536e1fe9044e2/694e71faf1ad267a06677348/main.mp4",
    title: "Gheesutrā Hand and Foot Cream",
    price: 828,
    views: 1600,
    likes: 18,
  },
];

export default function WatchAndShop() {
  const [products, setProducts] = useState(productsData);
  const [liked, setLiked] = useState(() => {
    return JSON.parse(localStorage.getItem("likedProducts")) || [];
  });

  const videoRefs = useRef({});

  // Persist liked products
  useEffect(() => {
    localStorage.setItem("likedProducts", JSON.stringify(liked));
  }, [liked]);

  // Intersection Observer for views
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            entry.isIntersecting &&
            !entry.target.dataset.viewed
          ) {
            const id = Number(entry.target.dataset.id);
            setProducts((prev) =>
              prev.map((p) =>
                p.id === id ? { ...p, views: p.views + 1 } : p
              )
            );
            entry.target.dataset.viewed = "true";
          }
        });
      },
      { threshold: 0.6 }
    );

    Object.values(videoRefs.current).forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => observer.disconnect();
  }, []);

  const toggleLike = (id) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              likes: liked.includes(id)
                ? p.likes - 1
                : p.likes + 1,
            }
          : p
      )
    );

    setLiked((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const handleShare = async (product) => {
    const shareData = {
      title: product.title,
      text: `Check out ${product.title}`,
      url: window.location.href + `?product=${product.id}`,
    };

    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(shareData.url);
      alert("Link copied to clipboard!");
    }
  };

  return (
  <div className="bg-[#f5f3ef] min-h-screen py-12 px-4 relative">
    
    {/* Heading */}
    <h2 className="text-2xl md:text-3xl font-semibold text-center text-[#b67a4c] mb-10 tracking-wide">
      Watch & Shop
    </h2>

    {/* Scroll Container */}
    <div className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4">
      {products.map((product) => (
        <div
          key={product.id}
          className="snap-start min-w-[260px] max-w-[260px] bg-white rounded-2xl shadow-md overflow-hidden"
        >
          {/* Video */}
          <div className="relative h-[380px] bg-black">
            <video
              ref={(el) => (videoRefs.current[product.id] = el)}
              data-id={product.id}
              src={product.video}
              autoPlay
              muted
              loop
              className="w-full h-full object-cover"
            />

            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            {/* Views */}
            <div className="absolute top-3 left-3 bg-white/80 text-[11px] px-2 py-1 rounded-full font-medium">
              {product.views} Views
            </div>

            {/* Actions */}
            <div className="absolute right-3 bottom-16 flex flex-col gap-4 items-center text-white">
              <button
                onClick={() => toggleLike(product.id)}
                className="flex flex-col items-center"
              >
                <Heart
                  className={`w-5 h-5 transition ${
                    liked.includes(product.id)
                      ? "fill-red-500 text-red-500 scale-110"
                      : "hover:scale-110"
                  }`}
                />
                <span className="text-[11px] mt-1">
                  {product.likes}
                </span>
              </button>

              <button
                onClick={() => handleShare(product)}
                className="flex flex-col items-center hover:scale-110 transition"
              >
                <Send className="w-5 h-5" />
                <span className="text-[11px] mt-1">
                  Share
                </span>
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="p-4">
            <h3 className="text-xs font-medium text-gray-700 truncate">
              {product.title}
            </h3>

            <p className="text-lg font-semibold mt-1 text-[#b67a4c]">
              ₹ {product.price}
            </p>

            <button className="mt-4 w-full bg-[#b67a4c] hover:bg-[#a2673f] text-white py-2 rounded-xl text-sm transition">
              Buy Now
            </button>
          </div>
        </div>
      ))}
    </div>

    {/* Reward Button */}
    <div className="fixed bottom-6 left-6 bg-[#b67a4c] hover:bg-[#a2673f] text-white px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2 cursor-pointer transition text-sm">
      <Gift size={16} />
      Reward
    </div>

    {/* WhatsApp */}
    <div
      onClick={() =>
        window.open("https://wa.me/919790586747", "_blank")
      }
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 p-3 rounded-full shadow-lg cursor-pointer transition"
    >
      <MessageCircle className="text-white w-5 h-5" />
    </div>
  </div>
)}