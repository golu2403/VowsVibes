import RelatedProducts from "@/components/RelatedProducts";
import React from "react";

const Page = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Product Details Section */}
        <div className="bg-white shadow-lg rounded-md w-full flex flex-col md:flex-row gap-8 p-6">
          {/* Left - Product Image */}
          <div className="flex flex-col items-center w-full md:w-1/2">
            <img
              src="/jewl_main.jpg"
              alt="Product"
              className="w-80 h-80 md:w-96 md:h-96 object-contain rounded-lg border p-2"
            />

            {/* Thumbnail Images */}
            <div className="flex gap-3 mt-4">
              <img
                src="/jewl1.jpg"
                className="w-16 h-16 md:w-20 md:h-20 border rounded-md cursor-pointer hover:border-blue-500"
                alt="thumb"
              />
              <img
                src="/jewl2.jpg"
                className="w-16 h-16 md:w-20 md:h-20 border rounded-md cursor-pointer hover:border-blue-500"
                alt="thumb"
              />
              <img
                src="/jewl3.jpg"
                className="w-16 h-16 md:w-20 md:h-20 border rounded-md cursor-pointer hover:border-blue-500"
                alt="thumb"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-6 w-full">
              <button className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold">
                Add to Cart
              </button>
              <button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold">
                Buy Now
              </button>
            </div>
          </div>

          {/* Right - Product Details */}
          <div className="w-full md:w-1/2 flex flex-col">
            <h1 className="text-2xl font-semibold text-gray-800">
              Sample Product Title - Flipkart Style
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-2">
              <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded">
                4.3 ★
              </span>
              <span className="text-gray-600 text-sm">
                1,245 Ratings & 320 Reviews
              </span>
            </div>

            {/* Price */}
            <p className="text-3xl font-bold text-gray-900 mt-4">₹19,999</p>
            <p className="text-sm text-green-600 font-medium">Special Price</p>

            {/* Offers */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-700">
                Available Offers
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-600 mt-2 space-y-1">
                <li>Bank Offer: 10% off on Credit Cards</li>
                <li>Free Delivery on orders above ₹500</li>
                <li>Extra 5% off with Flipkart Axis Bank Card</li>
              </ul>
            </div>

            {/* Description */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-700">
                Product Description
              </h3>
              <p className="text-sm text-gray-600 mt-2">
                This product is designed with top-notch quality and premium
                features. Perfect for everyday use, offering great value and
                durability.
              </p>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Related Products
          </h2>
          <RelatedProducts />
        </div>
      </div>
    </div>
  );
};

export default Page;
