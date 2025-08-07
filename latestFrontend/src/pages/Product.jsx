import React from "react";

const products = [
  {
    id: 1,
    name: "Gold Necklace Set",
    price: "Rs. 85,000",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk-0ljDBR79JnjjKhQICw7QN7rMkpJlGo8sUMiHyUW2KbaT6nYsN8sHzlEpfjuVkh-EyM&usqp=CAU",
  },
  {
    id: 2,
    name: "Diamond Ring",
    price: "Rs. 1,25,000",
    image: "https://i.etsystatic.com/10797896/r/il/fae560/3942882897/il_fullxfull.3942882897_opjx.jpg",
  },
  {
    id: 3,
    name: "Gold Bangles",
    price: "Rs. 70,000",
    image: "https://d25g9z9s77rn4i.cloudfront.net/uploads/product/1317/1707393557_d1043bcbd2d360aa99e6.png",
  },
  {
    id: 4,
    name: "Earrings Set",
    price: "Rs. 35,000",
    image: "https://i.ebayimg.com/images/g/YSQAAOSwOHNg9nFY/s-l400.jpg",
  },
  {
    id: 5,
    name: "Kundan Choker",
    price: "Rs. 95,000",
    image: "https://5.imimg.com/data5/ANDROID/Default/2024/5/418126735/YA/HF/DD/80463151/product-jpeg-500x500.jpg",
  },
  {
    id: 6,
    name: "Pearl Necklace",
    price: "Rs. 50,000",
    image: "https://chandranipearls.in/cdn/shop/files/Traditional_Real_Pearl_Necklace_Set_-_Chandrani_Pearls-4018411.jpg?v=1732274924&width=360",
  },
  {
    id: 7,
    name: "Bridal Jewelry Set",
    price: "Rs. 2,10,000",
    image: "https://www.shaadidukaan.com/vogue/wp-content/uploads/2020/04/50-gm-gold-set.jpg",
  },
  {
    id: 8,
    name: "Antique Maang Tikka",
    price: "Rs. 15,000",
    image: "https://storage.googleapis.com/pricemandu.com/images/products/full/7067475d4b7c0383fc057ea45beb5013cfbd2ef3.jpg",
  },
  {
    id: 9,
    name: "Stone Studded Ring",
    price: "Rs. 18,000",
    image: "https://i.ebayimg.com/images/g/Ja0AAOSwo0NhCkmm/s-l400.jpg",
  },
  {
    id: 10,
    name: "Temple Design Earrings",
    price: "Rs. 28,000",
    image: "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dw656c8bc8/images/hi-res/513916DBTABA00_1.jpg?sw=640&sh=640",
  },
  {
    id: 11,
    name: "Silver Toe Ring Set",
    price: "Rs. 8,000",
    image: "https://cdn.eternz.com/thumbnails/products/4_0a872657_thumbnail_1024.jpg",
  },
  {
    id: 12,
    name: "Oxidised Bracelet",
    price: "Rs. 12,500",
    image: "https://niluscollection.com/cdn/shop/files/e3989d19-a061-4f97-99aa-274929d2987a.jpg?v=1737114370&width=1946",
  },
  {
    id: 13,
    name: "Chain Pendant Set",
    price: "Rs. 29,000",
    image: "https://puregold.pk/wp-content/uploads/20220820_133523-600x600.jpg",
  },
  {
    id: 14,
    name: "Ethnic Nath (Nose Ring)",
    price: "Rs. 6,000",
    image: "https://5.imimg.com/data5/ANDROID/Default/2022/9/DJ/YH/QR/159528585/product-jpeg.jpg",
  },
  {
    id: 15,
    name: "Diamond Stud Earrings",
    price: "Rs. 72,000",
    image: "https://images-static.nykaa.com/media/catalog/product/c/5/c58bcddOAW22FIJE129_1.jpg?tr=w-500",
  },
];

function Good() {
  return (
    <div className="min-h-screen bg-white text-gray-800 px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-10 text-center text-pink-600">
          Our Products
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-gray-100 rounded-lg shadow-md p-4 flex flex-col items-center"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover rounded-md mb-4"
              />
              <h2 className="text-lg font-semibold text-center">{product.name}</h2>
              <p className="text-pink-600 font-bold">{product.price}</p>
              <button className="mt-3 bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700 transition-all">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Good;
