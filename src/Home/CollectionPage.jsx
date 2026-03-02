import { useParams } from "react-router-dom";
import { useState } from "react";
import { FaHeart } from "react-icons/fa";
import productsData from "../Product";

const CollectionPage = () => {
  const { category } = useParams();
  const products = productsData[category] || [];

  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    alert("Added to cart");
  };

  const calculateDiscount = (price, original) => {
    return Math.round(((original - price) / original) * 100);
  };

  return (
    <div className="w-full">

      {/* HERO SECTION */}
      <div className="bg-[#e6c3a5] text-center py-14">
        <h1 className="text-3xl md:text-4xl font-serif text-[#4a3b2a] capitalize">
          {category.replace("-", " ")} - Discover What’s New
        </h1>
      </div>

      {/* PRODUCTS */}
      <div className="bg-gray-100 py-16 px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">

          {products.map((product) => {
            const discount = calculateDiscount(
              product.price,
              product.originalPrice
            );

            return (
              <div key={product.id} className="relative text-center">

                {/* Discount Badge */}
                {product.originalPrice && (
                  <span className="absolute left-4 top-4 bg-[#c65d2e] text-white text-xs px-3 py-1 rounded-full">
                    {discount}% OFF
                  </span>
                )}

                {/* New Badge */}
                {product.isNew && (
                  <span className="absolute left-4 top-4 bg-[#e6c3a5] text-[#7a5c2e] text-xs px-3 py-1 rounded-full">
                    New Launch
                  </span>
                )}

                {/* Wishlist */}
                <div
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute right-4 top-4 bg-white p-2 rounded-full shadow cursor-pointer"
                >
                  <FaHeart
                    className={`text-sm ${
                      wishlist.includes(product.id)
                        ? "text-red-500"
                        : "text-gray-400"
                    }`}
                  />
                </div>

                {/* Product Card */}
                <div className="bg-white p-6 rounded-md shadow-sm hover:shadow-md transition duration-300">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-contain"
                  />
                </div>

                {/* Title */}
                <h3 className="mt-6 text-[#c65d2e] text-sm md:text-base font-medium">
                  {product.name}
                </h3>

                {/* Price */}
                <div className="mt-2">
                  <span className="text-lg font-semibold text-[#4a3b2a]">
                    ₹{product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="ml-2 text-sm line-through text-gray-400">
                      ₹{product.originalPrice}
                    </span>
                  )}
                </div>

                {/* Add To Cart */}
                <button
                  onClick={() => addToCart(product)}
                  className="mt-4 bg-[#c65d2e] text-white px-4 py-2 text-sm rounded hover:bg-[#a84d26] transition"
                >
                  Add to Cart
                </button>

              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
};

export default CollectionPage;