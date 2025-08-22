import React from "react";
import Heading from "../Products/Heading";
import Product from "../Products/Product";

const BestSellers = ({ products }) => {
  const sortedProducts = (products) => {
    return products.sort((a, b) => b.count - a.count);
  };

  return (
    <div className="w-full py-12 bg-white px-4">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <Heading 
            heading="Best Sellers" 
            className="text-3xl font-bold text-gray-800"
          />
          {/* {products && (
            <Link 
              to="/products/best-sellers" 
              className="text-primary-600 hover:text-primary-800 transition-colors duration-300 flex items-center"
            >
              View All
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5 ml-2" 
                viewBox="0 0 20 20" 
                fill="currentColor"
              >
                <path 
                  fillRule="evenodd" 
                  d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" 
                  clipRule="evenodd" 
                />
              </svg>
            </Link>
          )} */}
        </div>

        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts(products)
              .slice(0, 4)
              .map((product, index) => (
                <div 
                  key={product._id || index} 
                  className="transform transition-all duration-300 hover:scale-105"
                >
                  <Product product={product} />
                </div>
              ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg shadow-md">
            <p className="text-xl text-gray-500">
              No best-selling products available at the moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BestSellers;