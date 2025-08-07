import React, { useEffect, useState } from "react";
import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const PRODUCTS_PER_PAGE = 5;

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProducts(data);
        } else if (Array.isArray(data.data)) {
          setProducts(data.data);
        } else {
          console.error("Unexpected API response format:", data);
          setProducts([]);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch products:", err);
        setProducts([]);
      });
  }, []);

  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
  const startIndex = (page - 1) * PRODUCTS_PER_PAGE;
  const currentProducts = products.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);

  const goToPrevPage = () => setPage((p) => Math.max(1, p - 1));
  const goToNextPage = () => setPage((p) => Math.min(totalPages, p + 1));

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    // Redirect to /Khalti page
    navigate("/Khalti");
  };

  return (
    <div style={{ maxWidth: 800, margin: "auto", padding: 20 }}>
      <h2>Product List</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 20,
        }}
      >
        {currentProducts.map((product) => (
          <div
            key={product._id}
            style={{ border: "1px solid #ddd", padding: 10, borderRadius: 8, position: "relative" }}
          >
            {/* Favorite Icon */}
            <div
              onClick={() => toggleFavorite(product._id)}
              style={{
                position: "absolute",
                top: 10,
                right: 10,
                cursor: "pointer",
                color: favorites.includes(product._id) ? "red" : "gray",
              }}
            >
              {favorites.includes(product._id) ? <FaHeart /> : <FiHeart />}
            </div>

            {/* Image */}
            <img
              src={product.thumbnail}
              alt={product.productName || "Product image"}
              style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 4 }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://via.placeholder.com/150?text=No+Image";
              }}
            />

            {/* Product Info */}
            <h3>{product.productName || "Unnamed Product"}</h3>
            <p>
              Price: Rs.{" "}
              {typeof product.price === "number"
                ? product.price.toLocaleString()
                : "N/A"}
            </p>
            <p>Stock: {typeof product.stock === "number" ? product.stock : "N/A"}</p>

            {/* Add to Cart Button */}
            <button
              onClick={() => addToCart(product)}
              style={{
                marginTop: 8,
                backgroundColor: "#f59e0b",
                color: "#fff",
                border: "none",
                padding: "8px 12px",
                borderRadius: 4,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <FiShoppingCart /> Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div style={{ marginTop: 20, textAlign: "center" }}>
        <button onClick={goToPrevPage} disabled={page === 1}>
          Prev
        </button>
        <span style={{ margin: "0 10px" }}>
          Page {page} of {totalPages || 1}
        </span>
        <button onClick={goToNextPage} disabled={page === totalPages || totalPages === 0}>
          Next
        </button>
      </div>
    </div>
  );
}
