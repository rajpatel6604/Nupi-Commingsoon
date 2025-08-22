import React, { useEffect, useState } from "react";
import ApiService from "../../../service/ApiService";
import { apiPaths } from "../../../service/apiPaths";
import { X, Filter, Star, ArrowDown } from "lucide-react";

const ProductFilter = ({
  filters,
  loading,
  hasFilterChanges,
  handleFilterChange,
  applyFilters,
  resetFilters,
  selectedCategory,
  setSelectedCategory,
}) => {
  const [categories, setCategories] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await ApiService({
          method: "GET",
          endpoint: apiPaths.getCategories,
        });
        if (response?.data) {
          setCategories(response.data);
        } else {
          setCategories(null);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
        setCategories(null);
      }
    };
    fetchCategories();
  }, []);

  const closeFilter = () => {
    setIsFilterOpen(false);
  };

  // Generate star rating display
  const renderStarRating = (rating) => {
    if (!rating) return "All Ratings";
    return (
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className={`${i < rating ? "text-amber-500 fill-amber-500" : "text-gray-300"
              }`}
          />
        ))}
        {rating < 5 && <span className="ml-1">& above</span>}
      </div>
    );
  };

  return (
    <div className="relative">
      {/* Toggle Button */}
      <button
        onClick={() => setIsFilterOpen(true)}
        className="px-4 py-2 bg-[#182134] text-white rounded-md  transition-all duration-300 focus:outline-none focus:ring-offset-2 shadow-md"
      >
        <div className="flex items-center space-x-2">
          <Filter size={18} />
          <span className="font-medium">Filters</span>
        </div>
      </button>

      {/* Filter Box & Background Overlay */}
      {isFilterOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end transition-opacity duration-300 ease-in-out">
          {/* Clickable Background to Close */}
          <div className="absolute inset-0" onClick={closeFilter}></div>

          {/* Filter Box */}
          <div className="relative w-[350px] md:w-[400px] bg-white shadow-2xl h-full overflow-hidden animate-slide-in">
            {/* Header */}
            <div className="pt-6 px-6">
              <div className="flex justify-end items-center">
                <button
                  onClick={closeFilter}
                  className="text-black hover:text-[#616161] hover:rotate-180  transition-all"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Filter Content */}
            <div className="px-6 overflow-auto h-[calc(100%-80px)]">
              <div className="flex flex-col gap-6">
                {/* Category Dropdown */}
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-gray-800">
                    Category
                  </label>
                  <div className="relative">
                    <select
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2  bg-white shadow-sm appearance-none text-gray-700"
                      value={selectedCategory?._id || ""}
                      onChange={(e) => {
                        const selected = categories?.find(
                          (cat) => cat._id === e.target.value
                        );
                        setSelectedCategory(selected || { _id: "", name: "All" });
                      }}
                    >
                      <option value="">All Categories</option>
                      {Array.isArray(categories) &&
                        categories.map((category) => (
                          <option key={category._id} value={category._id}>
                            {category.categoryName || category.name}
                          </option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-700">
                      <ArrowDown size={16} />
                    </div>
                  </div>
                </div>

                {/* Sort By */}
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-gray-800">
                    Sort By
                  </label>
                  <div className="relative">
                    <select
                      name="sortBy"
                      value={filters.sortBy}
                      onChange={handleFilterChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 bg-white shadow-sm appearance-none text-gray-700"
                      disabled={loading}
                    >
                      <option value="">Relevance</option>
                      <option value="na">Name A-Z</option>
                      <option value="nz">Name Z-A</option>
                      <option value="d">Best Discount</option>
                      <option value="pl">Price: Low to High</option>
                      <option value="ph">Price: High to Low</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-700">
                      <ArrowDown size={16} />
                    </div>
                  </div>
                </div>

                {/* Price Range */}
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-gray-800">
                    Price Range
                  </label>
                  <div className="flex space-x-4">
                    <div className="flex-1 relative">
                      <input
                        type="number"
                        name="priceFrom"
                        placeholder="Min"
                        value={filters.priceFrom}
                        onChange={handleFilterChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2  bg-white shadow-sm text-gray-700"
                        disabled={loading}
                      />
                    </div>
                    <div className="flex-1 relative">
                      <input
                        type="number"
                        name="priceTo"
                        placeholder="Max"
                        value={filters.priceTo}
                        onChange={handleFilterChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2  bg-white shadow-sm text-gray-700"
                        disabled={loading}
                      />
                    </div>
                  </div>
                </div>

                {/* Customer Ratings */}
                {/* <div className="space-y-3">
                  <label className="block text-sm font-semibold text-gray-800">
                    Customer Ratings
                  </label>
                  <div className="relative">
                    <select
                      name="rating"
                      value={filters.rating || ""}
                      onChange={handleFilterChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2  bg-white shadow-sm appearance-none text-gray-700"
                      disabled={loading}
                    >
                      <option value="">All Ratings</option>
                      <option value="5">5★</option>
                      <option value="4">4★ & above</option>
                      <option value="3">3★ & above</option>
                      <option value="2">2★ & above</option>
                      <option value="1">1★ & above</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-700">
                      <ArrowDown size={16} />
                    </div>
                  </div>
                </div> */}
              </div>
            </div>

            {/* Footer with Apply and Reset Buttons */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gray-50 border-t border-gray-200">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => {
                    resetFilters();
                    closeFilter();
                  }}
                  disabled={loading}
                  className="flex-1 px-4 py-3 bg-white text-gray-700 rounded-lg hover:bg-gray-100 focus:ring-2 focus:ring-gray-500 font-medium border border-gray-300 transition-colors duration-300"
                >
                  Reset
                </button>
                <button
                  onClick={() => {
                    applyFilters();
                    closeFilter();
                  }}
                  disabled={loading || !hasFilterChanges()}
                  className="flex-1 px-4 py-3 bg-gradient-to-r text-white rounded-lg bg-[#182134] font-medium shadow-md transition-all duration-300"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Add a CSS animation for sliding in
const style = document.createElement('style');
style.textContent = `
  @keyframes slide-in {
    from {
      transform: translateX(100%);
    }
    to {
      transform: translateX(0);
    }
  }
  .animate-slide-in {
    animation: slide-in 0.3s ease-out forwards;
  }
`;
document.head.appendChild(style);

export default ProductFilter;