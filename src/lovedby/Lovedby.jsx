import { Heart, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState } from "react";

const productsData = [
  {
    id: 1,
    name: "Gheesutra Face Emulsion",
    description: "Penetrates into the skin's deepest layer",
    oldPrice: 2550,
    price: 2346,
    reviews: 762,
    sizes: ["30 ml", "50 ml"],
    image:
      "https://www.shankara.in/cdn/shop/files/GSFE_Users_Visibility.avif?v=1765348686&width=500",
  },
  {
    id: 2,
    name: "Kumkumadi Oil",
    description: "Illuminate your skin with red-gold Saffron",
    oldPrice: 2900,
    price: 2668,
    reviews: 763,
    sizes: ["30ml", "18ml", "5ml"],
    image:
      "https://www.shankara.in/cdn/shop/files/2_Kumkumadi_Oil_PDP.avif?v=1765870688&width=500",
  },
  {
    id: 3,
    name: "Timeless Restorative Skin Elixir",
    description: "100% active formula that hydrates, brightens & firms",
    oldPrice: 4500,
    price: 4140,
    reviews: 421,
    sizes: ["30ml"],
    image:
      "https://www.shankara.in/cdn/shop/files/Timeless_Restorative_Skin_Elixir_02.avif?v=1766119249&width=500",
  },
  {
    id: 4,
    name: "Illuminate Kohl Kajal - Matte Black",
    description: "Pure ghee Kajal for waterline perfection",
    oldPrice: 650,
    price: 598,
    reviews: 302,
    sizes: ["0.3g"],
    image:
      "https://www.shankara.in/cdn/shop/files/2_Illuminate_Kohl_Kajal_-Matte_Black.avif?v=1765950871&width=500",
  },
];

export default function LovedByCustomers() {
  const [products] = useState(productsData);
  const [selectedSize, setSelectedSize] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [startIndex, setStartIndex] = useState(0);

  const visibleProducts = products.slice(startIndex, startIndex + 4);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToCart = (product) => {
    const size = selectedSize[product.id] || product.sizes[0];

    setCart((prev) => [...prev, { ...product, selectedSize: size }]);

    alert(`${product.name} (${size}) added to cart`);
  };

  const nextSlide = () => {
    if (startIndex + 4 < products.length) {
      setStartIndex(startIndex + 1);
    }
  };

  const prevSlide = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  return (
    <section className="bg-[#f5f2ee] py-20 relative">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif text-gray-800 mb-6">
          Loved By Customers
        </h2>
        <button className="bg-[#b67a4d] text-white px-10 py-3 tracking-[3px] text-sm">
          VIEW ALL
        </button>
      </div>

      {/* Slider Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-5 top-1/2 -translate-y-1/2 bg-white p-4 rounded-full shadow-md"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-5 top-1/2 -translate-y-1/2 bg-white p-4 rounded-full shadow-md"
      >
        <ChevronRight size={20} />
      </button>

      {/* Products */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-14 px-8">
        {visibleProducts.map((product) => {
          const discount = Math.round(
            ((product.oldPrice - product.price) / product.oldPrice) * 100
          );

          return (
            <div key={product.id} className="relative text-center group">
              {/* Dynamic Discount */}
              <div className="absolute top-3 left-3 bg-[#d8733b] text-white text-xs font-semibold px-3 py-2 rounded-full">
                {discount}% OFF
              </div>

              {/* Wishlist */}
              <div
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-3 right-3 bg-white p-2 rounded-full shadow cursor-pointer"
              >
                <Heart
                  size={16}
                  className={
                    wishlist.includes(product.id)
                      ? "text-red-500 fill-red-500"
                      : "text-gray-600"
                  }
                />
              </div>

              {/* Image */}
              <div className="h-72 flex items-center justify-center mb-6 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full object-contain transition duration-700 group-hover:scale-110"
                />
              </div>

              <h3 className="text-[#c1682c] font-medium text-lg mb-3">
                {product.name}
              </h3>

              <p className="text-gray-600 text-sm mb-4 px-4">
                {product.description}
              </p>

              {/* Rating */}
              <div className="flex justify-center items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-teal-700 fill-teal-700"
                  />
                ))}
                <span className="text-sm text-gray-500">
                  ({product.reviews})
                </span>
              </div>

              {/* Price */}
              <div className="mb-5">
                <span className="line-through text-gray-400 mr-2">
                  ₹ {product.oldPrice}
                </span>
                <span className="text-xl text-gray-800 font-semibold">
                  ₹ {product.price}
                </span>
              </div>

              {/* Size Selection */}
              <div className="flex justify-center gap-3 mb-6">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() =>
                      setSelectedSize({
                        ...selectedSize,
                        [product.id]: size,
                      })
                    }
                    className={`px-4 py-1 border text-sm transition ${
                      selectedSize[product.id] === size
                        ? "bg-[#b67a4d] text-white border-[#b67a4d]"
                        : "border-[#b67a4d] text-[#b67a4d]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {/* Add To Cart */}
              <button
                onClick={() => addToCart(product)}
                className="bg-[#b67a4d] text-white px-10 py-3 tracking-wide hover:bg-[#a8683d] transition duration-300"
              >
                ADD TO CART
              </button>
            </div>
          );
        })}
      </div>

      {/* Floating Cart Count */}
      <div className="fixed bottom-6 right-6 bg-black text-white px-5 py-3 rounded-full shadow-lg">
        Cart: {cart.length}
      </div>
    </section>
  );
}