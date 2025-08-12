import React from "react";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/products.json");
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const productsArray = await response.json();

        console.log("URL id:", id, typeof id);
        console.log("All products:", productsArray);

        const foundProduct = productsArray.find((p) => p.id === parseInt(id));
        console.log("Found product:", foundProduct);

        setProduct(foundProduct);
      } catch (error) {
        console.error("Error loading products:", error);
      }
    };

    fetchProducts();
  }, [id]);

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
            src={product.image}
            alt={product.title}
            className="max-h-[400px] object-contain"
          />
        </div>

        {/* Details */}
        <div>
          <h1 className="text-3xl font-bold mb-3">{product.title}</h1>
          <p className="text-2xl font-semibold text-green-600">
            ${product.price}
          </p>
          <p className="text-yellow-500 mt-2">
            ⭐ {product.rating} ({product.reviews} reviews)
          </p>

          {/* Quantity Selector */}
          <div className="flex items-center mt-4">
            <button
              className="px-3 py-1 border rounded-l"
              onClick={() => setQty((prev) => (prev > 1 ? prev - 1 : 1))}
            >
              -
            </button>
            <span className="px-4 py-1 border-t border-b">{qty}</span>
            <button
              className="px-3 py-1 border rounded-r"
              onClick={() => setQty((prev) => prev + 1)}
            >
              +
            </button>
          </div>

          {/* Add to Cart */}
          <button className="mt-5 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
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
                src={item.image}
                alt={item.title}
                className="h-40 w-full object-contain mb-2"
              />
              <p className="font-medium">{item.title}</p>
              <p className="text-green-600 font-semibold">${item.price}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
