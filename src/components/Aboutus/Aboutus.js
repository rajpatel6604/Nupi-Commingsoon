import React from "react";
import { Link } from "react-router-dom";

const Aboutus = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 grid-cols-1 items-center gap-12">
          {/* Image Section */}
          <div className="order-2 md:order-1">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              {/* Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-secondColor/20 rounded-full"></div>

              <img
                className="w-full h-auto object-cover rounded-2xl transition-all duration-500 hover:scale-105"
                src="https://img.freepik.com/premium-photo/person-holding-bottle-laundry-detergent-stack-folded-clothes_1025556-90146.jpg"
                alt="About Hejal Detergent"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>

              {/* Brand watermark */}
              <div className="absolute bottom-4 left-4 bg-white/90 px-3 py-2 rounded-lg shadow-lg">
                <p className="text-[#182134] font-bold">Hejal Detergent</p>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="order-1 md:order-2">
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                  About <span className="text-[#182134]">Hejal Detergent</span>
                </h1>
                <div className="h-1 w-20 bg-[#182134]"></div>
              </div>

              <p className="text-gray-700 text-lg font-medium leading-relaxed">
                Hejal Detergent is a leading innovator in detergent
                manufacturing, dedicated to delivering cutting-edge cleaning
                solutions that prioritize efficiency, sustainability, and
                quality.
              </p>

              <p className="text-gray-700 text-lg font-medium leading-relaxed">
                Our advanced formulas ensure deep stain removal while remaining
                gentle on fabrics and environmentally friendly. We combine
                innovation, affordability, and eco-conscious practices to create
                products that redefine cleaning excellence.
              </p>

              {/* Call to Action Button */}
              <div className="pt-6">
                <Link to="/contact">
                  <button className="group relative px-10 py-4 text-lg font-semibold text-white bg-[#182134] rounded-lg overflow-hidden">
                    <span className="relative z-10">Contact Us</span>
                    <span className="absolute inset-0 bg-gradient-to-r from-[#182134] to-[#2c3e50] transform transition-transform duration-300 group-hover:scale-105"></span>
                    <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-400"></span>
                    <span className="absolute top-0 right-0 w-12 h-12 -mt-4 -mr-4 bg-blue-400 opacity-20 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-500"></span>
                  </button>
                </Link>
              </div>  
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aboutus;
