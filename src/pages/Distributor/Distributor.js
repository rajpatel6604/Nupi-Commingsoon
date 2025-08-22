import React from "react";
import { Link } from "react-router-dom";

const Distributor = () => {
  return (
    <div className=" flex items-center justify-center px-4 py-7">
      <div className="container mx-auto">
        <div className="border-[1px] border-[#ccc] w-full bg-white rounded-2xl overflow-hidden grid md:grid-cols-2">
          {/* Left Side - Blue Section */}
          <div className="bg-[#182134] p-8 flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Become a Distributor
            </h2>
            <p className="text-white text-opacity-80">
              Unlock a lucrative business opportunity by becoming a distributor
              for Hejal Detergents. Join our network to distribute high-quality
              and effective laundry solutions.
            </p>
          </div>

          {/* Right Side - Call to Action */}
          <div className="p-8 flex flex-col justify-center items-center text-center">
            <h1 className="text-4xl font-bold text-black mb-4">
              Partner with Hejal Detergents
            </h1>
            <p className="text-gray-600 mb-8 max-w-md">
              Expand your business with our trusted laundry solutions. Become a
              Hejal Detergents distributor today!
            </p>
            <div className="space-x-4">
              <Link
                to="/distributorinquiryForm"
                className="bg-[#182134] hover:bg-[#40b8ec] text-white px-6 py-3 rounded-lg transition-colors"
              >
                Distributor Inquiry
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Distributor;
