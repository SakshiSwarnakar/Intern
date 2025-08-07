import React from "react";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-pink-50 to-white text-gray-800 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-10 text-center text-pink-600 tracking-wide">
          About Shuvakamana Jewellery
        </h1>

        {/* Content Section */}
        <div className="grid md:grid-cols-2 gap-10 items-center mb-12">
          {/* Text Content */}
          <div className="space-y-5 text-lg leading-relaxed">
            <p>
              At <span className="font-semibold">Shuvakamana Jewellery</span>, every piece we
              design is more than just an accessory—it's a piece of your story.
            </p>
            <p>
              Our passion lies in blending traditional craftsmanship with modern elegance. From
              radiant gold pendants to dazzling diamond sets, our jewelry is made to mark
              unforgettable moments.
            </p>
            <p>
              With a commitment to authenticity and trust, we collaborate with expert artisans to
              bring timeless designs to life. Explore our showroom or online store to witness the
              magic of meaningful jewellery.
            </p>
          </div>

          {/* Image */}
          <div>
            <img
              src="https://t3.ftcdn.net/jpg/06/23/25/74/360_F_623257407_BGCGQwfFn2cW7n8rEUmg4PMEEDS3SXnJ.jpg"
              alt="Jewellery Store"
              className="rounded-2xl shadow-lg transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-12">
          <h2 className="text-3xl font-bold text-pink-600 mb-6 text-center">Our Mission & Vision</h2>
          <div className="grid md:grid-cols-2 gap-10 text-lg">
            <div>
              <h3 className="text-xl font-semibold text-pink-500 mb-2">Our Mission</h3>
              <p>
                To create exceptional jewellery that honors Nepalese culture and empowers individuals
                to shine with confidence and pride.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-pink-500 mb-2">Our Vision</h3>
              <p>
                To be Nepal’s most trusted and cherished jewellery brand, known for elegance, ethics,
                and emotional connection.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-pink-600 mb-4">Contact Us</h2>
          <p className="text-lg">
            <strong>Phone:</strong> <span className="text-pink-500">9842061080</span>
          </p>
          <p className="text-lg">
            <strong>Email:</strong> <span className="text-pink-500">shuvakamana@gmail.com</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
