import React from "react";
import { Leaf, Droplet, Sprout, Heart, HandHeart } from "lucide-react";

const features = [
  {
    icon: <Leaf size={38} />,
    title: "CLEAN INGREDIENTS",
  },
  {
    icon: <Droplet size={38} />,
    title: "RESULT ORIENTED",
  },
  {
    icon: <Sprout size={38} />,
    title: "AYURVEDA INSPIRED",
  },
  {
    icon: <HandHeart size={38} />,
    title: "CRUELTY FREE",
  },
  {
    icon: <Heart size={38} />,
    title: "NET PROFITS DONATED",
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-[#efefef] py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-between items-center text-center gap-10">
          {features.map((item, index) => (
            <div key={index} className="flex-1 min-w-[180px]">
              <div className="w-[150px] h-[150px] mx-auto mb-6 rounded-full border-2 border-[#b88a2c] flex items-center justify-center text-[#b88a2c]">
                {item.icon}
              </div>
              <p className="text-sm tracking-wider text-gray-600 font-medium">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}