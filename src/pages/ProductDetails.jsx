import React from "react";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/cartSlice";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../context/NotificationContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [qty, setQty] = useState(1);
  const dispatch = useDispatch();
  const user = useAuth();
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/data/products.json");
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        
        // Handle the nested structure - products are in data.products
        const productsArray = data.products || data;
        setAllProducts(productsArray);

        console.log("URL id:", id, typeof id);
        console.log("All products:", productsArray);

        // Try to find product by string or number ID
        const foundProduct = productsArray.find((p) => 
          p.id === parseInt(id) || p.id === id
        );
        console.log("Found product:", foundProduct);

        setProduct(foundProduct);
      } catch (error) {
        console.error("Error loading products:", error);
      }
    };

    fetchProducts();
  }, [id]);

  const handleAddToCart = () => {
    if (!user) {
      navigate("/signup");
      return;
    }
    
    dispatch(
      addItem({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        qty: qty,
      })
    );
    
    showNotification(`${product.title} added to cart!`, "success");
  };

  // Helper function to fix image paths
  const getImagePath = (imagePath) => {
    if (!imagePath) return "/placeholder.png";
    // If it's already an absolute path, return as is
    if (imagePath.startsWith("/")) return imagePath;
    // If it's a relative path, make it absolute
    if (imagePath.startsWith("./")) {
      return imagePath.replace("./", "/");
    }
    return `/${imagePath}`;
  };

  if (!product) {
    return <div className="p-10 text-center">Loading product...Hang on🙏🥹</div>;
  }

  const relatedProducts = allProducts.filter((p) => p.id !== product.id);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Main Section */}
      <div className="grid md:grid-cols-2 gap-10">
        {/* Image */}
        <div className="bg-gray-100 rounded-lg p-4 flex items-center justify-center">
          <img
            src={getImagePath(product.image)}
            alt={product.title}
            className="max-h-[400px] object-contain"
          />
        </div>

        {/* Details */}
        <div>
          <h1 className="text-3xl font-bold mb-3">{product.title}</h1>
          <div className="flex items-center gap-2 mb-3">
            <p className="text-2xl font-semibold text-green-600">
              ${product.price}
            </p>
            {product.oldPrice && (
              <p className="text-lg text-gray-400 line-through">${product.oldPrice}</p>
            )}
          </div>
          <p className="text-yellow-500 mt-2 mb-4">
            ⭐ {product.rating} ({product.reviews} reviews)
          </p>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium">Quantity:</span>
            <div className="flex items-center border rounded">
              <button
                className="px-3 py-1 border-r hover:bg-gray-100"
                onClick={() => setQty((prev) => (prev > 1 ? prev - 1 : 1))}
              >
                -
              </button>
              <span className="px-4 py-1">{qty}</span>
              <button
                className="px-3 py-1 border-l hover:bg-gray-100"
                onClick={() => setQty((prev) => prev + 1)}
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button 
            onClick={handleAddToCart}
            className="w-full md:w-auto px-8 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-14">
        <h2 className="text-2xl font-semibold mb-5">Related Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {relatedProducts.slice(0, 4).map((item) => (
            <Link
              to={`/product/${item.id}`}
              key={item.id}
              className="border rounded-lg p-4 hover:shadow-lg transition"
            >
              <img
                src={getImagePath(item.image)}
                alt={item.title}
                className="h-40 w-full object-contain mb-2"
              />
              <p className="font-medium line-clamp-2">{item.title}</p>
              <p className="text-green-600 font-semibold">${item.price}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
