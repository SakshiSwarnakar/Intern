
import React from "react";
import { FiHeart, FiShoppingBag } from "react-icons/fi";

const products = [
  {
    id: 1,
    name: "18K Gold Pendant Set",
    price: "350000",
    image: "https://i.pinimg.com/736x/21/0e/50/210e507bd9728b22fccf85e083bf3a2a.jpg",
    category: "Necklaces"
  },
  {
    id: 2,
    name: "Classic Diamond Ring",
    price: "200000",
    image: "https://i.pinimg.com/1200x/e0/c4/ac/e0c4ac1e4b8283f78ad0cacd56901a30.jpg",
    category: "Rings"
  },
  {
    id: 3,
    name: "Elegant Gold Bracelet",
    price: "250000",
    image: "https://i.pinimg.com/736x/0b/62/30/0b6230261d678a3c1ed82402ba6af697.jpg",
    category: "Bracelets"
  },
  {
    id: 4,
    name: " Pearl Earrings",
    price: "150000",
    image: "https://i.pinimg.com/1200x/8b/d1/69/8bd1699248b23b03ba2e9b1f0b70d6fe.jpg",
    category: "Earrings"
  },
  {
    id: 5,
    name: "Silver Gemstone Necklace",
    price: "29000",
    image: "https://i.pinimg.com/1200x/0a/82/35/0a8235c002bc77a8ddb096122801166b.jpg",
    category: "Necklaces"
  },
  {
    id: 6,
    name: "Minimal Gold Hoops",
    price: "110000",
    image: "https://i.pinimg.com/736x/36/cf/de/36cfdedb59426c1a7097ca1943b7e5b9.jpg",
    category: "Earrings"
  },
  {
    id: 7,
    name: "Crystal Drop Earrings",
    price: "180000",
    image: "https://i.pinimg.com/736x/cf/fc/7f/cffc7f673f81f24223d31f53df1808bc.jpg",
    category: "Earrings"
  },
  {
    id: 8,
    name: "Designer Diamond Bangle",
    price: "300000",
    image: "https://i.pinimg.com/1200x/e6/0d/4a/e60d4a2bfb0d03350c8aa2168b76a967.jpg",
    category: "Bracelets"
  }
];

const FinestCollectionSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-20">
      <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-center">
        Our Finest Collection
      </h2>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map(({ id, name, price, image, category }) => (
          <div
            key={id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300 group"
          >
            <div className="relative overflow-hidden">
              <img
                src={image}
                alt={name}
                className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-500"
                loading="lazy"
              />
              <div className="absolute top-4 right-4 flex flex-col space-y-2">
                <button className="bg-white p-2 rounded-full text-gray-700 hover:text-pink-600 shadow-md hover:shadow-lg transition">
                  <FiHeart size={18} />
                </button>
                <button className="bg-white p-2 rounded-full text-gray-700 hover:text-pink-600 shadow-md hover:shadow-lg transition">
                  <FiShoppingBag size={18} />
                </button>
              </div>
              {category === "Earrings" && (
                <div className="absolute top-4 left-4 bg-pink-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  New Arrival
                </div>
              )}
            </div>
            <div className="p-4">
              <span className="text-sm text-gray-500">{category}</span>
              <h3 className="text-lg font-medium text-gray-900 mt-1">{name}</h3>
              <div className="flex justify-between items-center mt-3">
                <p className="text-pink-600 font-semibold">{price}</p>
                <button className="text-gray-700 hover:text-pink-600 text-sm font-medium">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FinestCollectionSection;
