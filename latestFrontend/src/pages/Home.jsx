import React from "react";
import { FiShoppingBag, FiHeart, FiSearch, FiUser, FiMenu } from "react-icons/fi";
import FinestCollectionSection from "./finest";

const products = [
  {
    id: 1,
    name: "Elegant Gold Necklace",
    price: "300000",
    image: "https://images.unsplash.com/photo-1600180758899-b18e7b3930a7?auto=format&fit=crop&w=400&q=80",
    category: "Necklaces"
  },
  {
    id: 2,
    name: "Diamond Stud Earrings",
    price: "250000",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=80",
    category: "Earrings"
  },
  {
    id: 3,
    name: "Gold Charm Bracelet",
    price: "230000",
    image: "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=400&q=80",
    category: "Bracelets"
  },
  {
    id: 4,
    name: "Pearl Drop Earrings",
    price: "450000",
    image: "https://images.unsplash.com/photo-1562887289-7c1c75d38543?auto=format&fit=crop&w=400&q=80",
    category: "Earrings"
  },
];

const categories = ["All", "Necklaces", "Earrings", "Bracelets", "Rings", "Watches"];

const HomePage = () => {
  const [activeCategory, setActiveCategory] = React.useState("All");


return (
 <div className="min-h-screen bg-gray-50">
  {/* Navigation */}
  <nav className="bg-white shadow-sm py-4 px-6">
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      <div className="flex items-center space-x-8">
        <h1 className="text-2xl font-bold text-gray-900">Shuvakamana Jewellery</h1>
        <div className="hidden md:flex space-x-6">
          <a href="#" className="text-gray-700 hover:text-pink-600">Home</a>
          <a href="#" className="text-gray-700 hover:text-pink-600">Shop</a>
          <a href="#" className="text-gray-700 hover:text-pink-600">Collections</a>
          <a href="/about" className="text-gray-700 hover:text-pink-600">About</a>
                    <a href="/product" className="text-gray-700 hover:text-pink-600">Product</a>

        </div>
      </div>

      {/* Right side: Login/Register + Icons */}
      <div className="flex items-center space-x-4">
        {/* Login Button */}
        <a 
          href="/login" 
          className="px-4 py-2 border border-pink-600 text-pink-600 rounded hover:bg-pink-600 hover:text-white transition duration-300"
        >
          Login
        </a>

        {/* Register Button */}
        <a 
          href="/register" 
          className="px-4 py-2 border border-pink-600 text-pink-600 rounded hover:bg-pink-600 hover:text-white transition duration-300"
        >
          Register
        </a>

        {/* Icons */}
        <button className="p-2 text-gray-700 hover:text-pink-600">
          <FiSearch size={20} />
        </button>
        <button className="p-2 text-gray-700 hover:text-pink-600 relative">
          <FiHeart size={20} />
          <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">3</span>
        </button>
        <button className="p-2 text-gray-700 hover:text-pink-600 relative">
          <FiShoppingBag size={20} />
          <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">2</span>
        </button>
        <button className="md:hidden p-2 text-gray-700">
          <FiMenu size={20} />
        </button>
      </div>
    </div>
  </nav>


      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="max-w-7xl mx-auto px-6 py-32 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Timeless Elegance, Modern Style</h1>
          <p className="text-xl max-w-2xl mx-auto mb-8">
            Handcrafted jewelry designed to celebrate your unique beauty and story.
          </p>
          <button className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-md text-lg transition duration-300 transform hover:scale-105">
            Explore Collection
          </button>
        </div>
        <img 
          src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=1600&q=80" 
          alt="Jewelry" 
          className="w-full h-full object-cover absolute inset-0"
        />
      </section>

      {/* Category Filter */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full whitespace-nowrap ${activeCategory === category ? 'bg-pink-600 text-white' : 'bg-white text-gray-700 border border-gray-200 hover:border-pink-300'}`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
          <FinestCollectionSection />


      {/* Newsletter */}
      <section className="bg-gray-100 py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">Join Our Newsletter</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Subscribe to receive updates, access to exclusive deals, and be the first to know about new collections.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto sm:max-w-xl">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            />
            <button className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-md text-lg transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">SHUVAKAMANA JEWELLERY</h3>
            <p className="text-gray-400">
              Crafting exquisite jewelry that tells your unique story since 2010.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">All Jewelry</a></li>
              <li><a href="#" className="hover:text-white">New Arrivals</a></li>
              <li><a href="#" className="hover:text-white">Best Sellers</a></li>
              <li><a href="#" className="hover:text-white">Sale</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Customer Care</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
              <li><a href="#" className="hover:text-white">FAQs</a></li>
              <li><a href="#" className="hover:text-white">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white">Size Guide</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="text-gray-400 hover:text-white">FB</a>
              <a href="#" className="text-gray-400 hover:text-white">IG</a>
              <a href="#" className="text-gray-400 hover:text-white">TW</a>
              <a href="#" className="text-gray-400 hover:text-white">PIN</a>
            </div>
            <p className="text-gray-400">support@SHUVAKAMANAJEWL.com</p>
            <p className="text-gray-400">9842061080</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
