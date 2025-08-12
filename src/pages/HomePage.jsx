import React, { useState, useEffect } from "react";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { BsPhone, BsSmartwatch, BsCameraVideo } from "react-icons/bs";
import { PiHeadphonesLight } from "react-icons/pi";
import { TbDeviceGamepad2 } from "react-icons/tb";
import { MdComputer } from "react-icons/md";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/cartSlice";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function HomeScreen() {
  const [fetchedProducts, setFetchedProducts] = useState([]);
  const dispatch = useDispatch();
  const user = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/data/products.json")
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setFetchedProducts(data.products || data);
      })
      .catch((err) => console.error("Error loading products:", err));
  }, []);

  return (
    <div className="w-full bg-white">
      <div className="max-w-screen-xl mx-auto px-4 md:px-20 lg:px-20 py-8 space-y-16">
        {/* HERO SECTION */}
        <section className="w-full max-w-[1440px]">
          <div className="flex flex-col md:flex-row gap-9">
            {/* Left - Category List */}
            <div className="bg-white border rounded-md w-full md:w-[33%] shadow-sm">
              <ul className=" text-sm font-medium text-gray-800">
                <li className="py-3 px-4 hover:text-red-600 cursor-pointer">
                  Woman’s Fashion <span className="float-right">&gt;</span>
                </li>
                <li className="py-3 px-4 hover:text-red-600 cursor-pointer">
                  Men’s Fashion <span className="float-right">&gt;</span>
                </li>
                <li className="py-3 px-4 hover:text-red-600 cursor-pointer">
                  Electronics
                </li>
                <li className="py-3 px-4 hover:text-red-600 cursor-pointer">
                  Home & Lifestyle
                </li>
                <li className="py-3 px-4 hover:text-red-600 cursor-pointer">
                  Medicine
                </li>
                <li className="py-3 px-4 hover:text-red-600 cursor-pointer">
                  Sports & Outdoor
                </li>
                <li className="py-3 px-4 hover:text-red-600 cursor-pointer">
                  Baby’s & Toys
                </li>
                <li className="py-3 px-4 hover:text-red-600 cursor-pointer">
                  Groceries & Pets
                </li>
                <li className="py-3 px-4 hover:text-red-600 cursor-pointer">
                  Health & Beauty
                </li>
              </ul>
            </div>

            {/* Right - Promo Banner with Text and Image */}
            <div className="w-full md:w-[90%] bg-black text-white rounded-md flex items-center justify-between px-6 py-10 relative overflow-hidden">
              {/* Text Section */}
              <div className="space-y-4 max-w-md w-1/2">
                <p className="text-sm text-white/80">iPhone 14 Series</p>
                <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                  Up to 10% <br /> off Voucher
                </h2>
                <button className="underline underline-offset-4 text-white font-semibold hover:text-red-600 transition">
                  Shop Now →
                </button>
              </div>

              {/* Hero Image */}
              <div className="w-1/2 flex justify-end">
                <img
                  src="./hero.png"
                  alt="iPhone Banner"
                  className="h-64 md:h-80 object-contain"
                />
              </div>

              {/* Pagination Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                <span className="w-2 h-2 rounded-full bg-gray-400"></span>
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                <span className="w-2 h-2 rounded-full bg-gray-400"></span>
                <span className="w-2 h-2 rounded-full bg-gray-400"></span>
              </div>
            </div>
          </div>
        </section>

        {/* FLASH SALES SECTION */}
        <section>
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start mb-8 ">
            <div>
              <div className="flex items-center space-x-2 shrink-0">
                <span className="w-2 h-6 bg-red-600 rounded"></span>
                <p className="text-red-600 font-semibold text-sm">Today's</p>
              </div>
              <h2 className="text-2xl md:text-2xl font-bold mt-1 text-gray-600">
                Flash Sales
              </h2>
            </div>

            <div className="flex gap-3 text-sm font-semibold mt-4 md:mt-0 shrink-0">
              <div className="flex flex-col items-start space-x-1">
                <span className="text-gray-600 shrink-0">Days</span>
                <span className="text-black font-bold text-2xl shrink-0">
                  03 <span className="text-red-600">:</span>
                </span>
              </div>
              <div className="flex flex-col items-start space-x-1 shrink-0">
                <span className="text-gray-600">Hours</span>
                <span className="text-black font-bold text-2xl shrink-0">
                  23 <span className="text-red-600">:</span>
                </span>
              </div>
              <div className="flex flex-col items-start space-x-1 shrink-0">
                <span className="text-gray-600">Minutes</span>
                <span className="text-black font-bold text-2xl shrink-0">
                  19 <span className="text-red-600">:</span>
                </span>
              </div>
              <div className="flex flex-col items-start space-x-1 shrink-0">
                <span className="text-gray-600">Seconds</span>
                <span className="text-black font-bold text-2xl shrink-0">
                  56
                </span>
              </div>
            </div>
          </div>
          {/* Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-7 text-black">
            {fetchedProducts.slice(0, 5).map((product) => (
              <div
                key={product.id}
                className="bg-gray-50 rounded-lg p-3 shadow-sm relative group"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-36 object-contain mx-auto"
                />
                <p className="text-sm font-semibold mb-1">{product.title}</p>
                {/* price, rating etc */}
                <button
                  onClick={() => {
                    if (!user) return navigate("/signup");
                    dispatch(
                      addItem({
                        id: product.id,
                        title: product.title,
                        price: product.price,
                        image: product.image,
                      })
                    );
                  }}
                  className="w-full bg-red-600 text-white py-2 rounded-xl text-sm mt-2 hidden group-hover:block"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>

          {/* View Button */}
          <div className="flex justify-center mt-10">
            <button className="bg-red-600 hover:text-black text-white px-6 py-2 text-sm font-medium">
              View All Products
            </button>
          </div>
        </section>

        {/* BROWSE BY CATEGORY SECTION */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-6 bg-red-600 rounded-sm"></span>
            <p className="text-red-600 font-semibold text-sm">Categories</p>
          </div>
          <div className="flex justify-between items-center">
            <h2 className="text-black text-xl md:text-2xl font-semibold shrink-0">
              Browse By Category
            </h2>
            <div className="flex items-center gap-1 shrink-0 ml-2">
              <button className=" bg-gray-200 rounded-full text-black hover:bg-red-600 hover:text-white transition-colors duration-200">
                <FaArrowLeft />
              </button>
              <button className="bg-gray-200 rounded-full text-black hover:bg-red-600 hover:text-white transition-colors duration-200 shrink-0 mr-1">
                <FaArrowRight />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 text-black">
            {[
              { icon: <BsPhone className="text-2xl" />, label: "Phones" },
              { icon: <MdComputer className="text-2xl" />, label: "Computers" },
              {
                icon: <PiHeadphonesLight className="text-2xl" />,
                label: "Headphones",
              },
              {
                icon: <BsCameraVideo className="text-2xl" />,
                label: "Cameras",
              },
              {
                icon: <BsSmartwatch className="text-2xl" />,
                label: "Smartwatches",
              },
              {
                icon: <TbDeviceGamepad2 className="text-2xl" />,
                label: "Gaming",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center p-4 border transition-colors duration-200 group cursor-pointer hover:bg-red-600"
              >
                <div className="text-2xl text-black group-hover:text-white">
                  {item.icon}
                </div>
                <p className="mt-2 text-sm font-medium text-black group-hover:text-white">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* BEST SELLING PRODUCTS */}
        <section>
          {/* Header */}
          <div className="flex flex-row justify-between items-center mb-8 ">
            <div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-6 bg-red-600 rounded"></span>
                <p className="text-red-600 font-semibold text-sm">This Month</p>
              </div>
              <h2 className="text-2xl md:text-2xl font-bold mt-1 text-gray-600">
                Best Selling Products
              </h2>
            </div>

            <div className="flex justify-center mt-10">
              <button className="bg-red-600 hover:text-black text-white px-6 py-2 text-sm font-medium">
                View All
              </button>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-7 text-black">
            {fetchedProducts.slice(4, 9).map((product) => (
              <div
                key={product.id}
                className="bg-gray-50 rounded-lg p-3 shadow-sm relative group"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-36 object-contain mx-auto"
                />
                <p className="text-sm font-semibold mb-1">{product.title}</p>
                {/* price, rating etc */}
                <button
                  onClick={() => {
                    if (!user) return navigate("/signup");
                    dispatch(
                      addItem({
                        id: product.id,
                        title: product.title,
                        price: product.price,
                        image: product.image,
                      })
                    );
                  }}
                  className="w-full bg-red-600 text-white py-2 rounded-xl text-sm mt-2 hidden group-hover:block"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* SECOND HERO IMAGE */}
        <div className="w-full l flex justify-center items-center">
          <img
            src="./hero2.png"
            alt="iPhone Banner"
            className=" object-cover"
          />
        </div>

        {/* EXPLORE PRODUCT SECTION */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-6 bg-red-600 rounded-sm"></span>
            <p className="text-red-600 font-semibold text-sm">Our Products</p>
          </div>
          <div className="flex justify-between items-center">
            <h2 className="text-black text-xl md:text-2xl font-semibold">
              Explore Our Products
            </h2>
            <div className="flex items-center gap-2">
              <button className="p-2 bg-gray-200 rounded-full text-black hover:bg-red-600 hover:text-white transition-colors duration-200">
                <FaArrowLeft />
              </button>
              <button className="p-2 bg-gray-200 rounded-full text-black hover:bg-red-600 hover:text-white transition-colors duration-200">
                <FaArrowRight />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-7 text-black">
            {fetchedProducts.slice(8, 18).map((product) => (
              <div
                key={product.id}
                className="bg-gray-50 rounded-lg p-3 shadow-sm relative group"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-36 object-contain mx-auto"
                />
                <p className="text-sm font-semibold mb-1">{product.title}</p>
                {/* price, rating etc */}
                <button
                  onClick={() => {
                    if (!user) return navigate("/signup");
                    dispatch(
                      addItem({
                        id: product.id,
                        title: product.title,
                        price: product.price,
                        image: product.image,
                      })
                    );
                  }}
                  className="w-full bg-red-600 text-white py-2 rounded-xl text-sm mt-2 hidden group-hover:block"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>

          {/* View Button */}
          <div className="flex justify-center mt-10">
            <button className="bg-red-600 hover:text-black text-white px-6 py-2 text-sm font-medium">
              View All Products
            </button>
          </div>
        </section>

        {/* NEW ARRIVALS */}
        <section>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-6 bg-red-600 rounded-sm"></span>
            <p className="text-red-600 font-semibold text-sm">Featured</p>
          </div>
          <div className="flex justify-between items-center">
            <h2 className="text-black text-xl md:text-2xl font-semibold">
              New Arrivals
            </h2>
          </div>
          <div className="w-full flex justify-center items-center my-6">
            <img
              src="./hero3.png"
              alt="iPhone Banner"
              className=" object-cover"
            />
          </div>
        </section>

        {/* LAST SECTION */}
        <section className="max-w-7xl mx-auto py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-black relative">
          {/* Feature Item */}
          <div className="flex flex-col items-center">
            <div className="bg-gray-200 rounded-full">
              <img
                src="./icon1.png"
                alt="Delivery Icon"
                className="w-10 h-10"
              />
            </div>
            <h3 className="font-semibold mt-4">FREE AND FAST DELIVERY</h3>
            <p className="text-sm mt-1">
              Free delivery for all orders over $140
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="bg-gray-200 rounded-full">
              <img
                src="./icon2.png"
                alt="Customer Service Icon"
                className="w-10 h-10"
              />
            </div>
            <h3 className="font-semibold mt-4">24/7 CUSTOMER SERVICE</h3>
            <p className="text-sm mt-1">Friendly 24/7 customer support</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="bg-gray-200 rounded-full">
              <img
                src="./icon3.png"
                alt="Money Back Icon"
                className="w-10 h-10"
              />
            </div>
            <h3 className="font-semibold mt-4">MONEY BACK GUARANTEE</h3>
            <p className="text-sm mt-1">We return money within 30 days</p>
          </div>
        </section>

        {/* Scroll to Top Button */}
        <a
          href="#top"
          className="fixed bottom-6 right-6 bg-gray-200 hover:bg-red-500 text-black p-3 rounded-full shadow-md transition"
          aria-label="Scroll to top"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 15l7-7 7 7"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}
