import React, { useEffect, useState, useCallback } from "react";
import Product from "../../home/Products/Product";
import ApiService from "../../../service/ApiService";
import { apiPaths } from "../../../service/apiPaths";
import NoProduct from "../../../assets/images/products/noproduct.jpg";
import ProductFilter from "./ProductFilter";

const AllProducts = ({
  itemsPerPage,
  selectedCategory,
  setSelectedCategory,
}) => {
  // State management
  const [itemOffset, setItemOffset] = useState(0);
  const [currentItems, setCurrentItems] = useState([]);

  // Filter states
  const [filters, setFilters] = useState({
    sortBy: "",
    priceFrom: "",
    priceTo: "",
    rating: null,
  });

  // Applied filters (only updated when Apply button is clicked)
  const [appliedFilters, setAppliedFilters] = useState({
    sortBy: "",
    priceFrom: "",
    priceTo: "",
    rating: null,
  });

  const [loading, setLoading] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);

  // Check if current filters are different from applied filters
  const hasFilterChanges = useCallback(() => {
    return (
      filters.sortBy !== appliedFilters.sortBy ||
      filters.priceFrom !== appliedFilters.priceFrom ||
      filters.priceTo !== appliedFilters.priceTo ||
      filters.rating !== appliedFilters.rating
    );
  }, [filters, appliedFilters]);

  // Function to fetch products
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        p: itemOffset,
        l: itemsPerPage,
        c: selectedCategory?._id || "",
        // Only include filter parameters if they are not empty
        ...(appliedFilters.sortBy && { sb: appliedFilters.sortBy }),
        ...(appliedFilters.priceFrom && { pf: appliedFilters.priceFrom }),
        ...(appliedFilters.priceTo && { pt: appliedFilters.priceTo }),
        ...(appliedFilters.rating && { r: appliedFilters.rating }),
      }).toString();

      const endpoint = `${apiPaths.getProducts}?${queryParams}`;
      const data = await ApiService({ method: "GET", endpoint });
      setCurrentItems(Array.isArray(data?.data) ? data.data : []);
      setInitialLoad(false);
    } catch (err) {
      console.error("Error fetching products:", err);
      setInitialLoad(false);
    }
    setLoading(false);
  }, [appliedFilters, itemOffset, itemsPerPage, selectedCategory]);

  // Fetch products when dependencies change
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Reset pagination and filters when category changes
  useEffect(() => {
    setItemOffset(0);
    setFilters({
      sortBy: "",
      priceFrom: "",
      priceTo: "",
      rating: null,
    });
    setAppliedFilters({
      sortBy: "",
      priceFrom: "",
      priceTo: "",
      rating: null,
    });
  }, [selectedCategory]);

  // Handle filter change
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Apply filters
  const applyFilters = () => {
    setAppliedFilters(filters);
    setItemOffset(0); // Reset pagination
  };

  // Reset filters
  const resetFilters = () => {
    const resetValues = {
      sortBy: "",
      priceFrom: "",
      priceTo: "",
      rating: null,
    };
    setFilters(resetValues);
    setAppliedFilters(resetValues);
    setItemOffset(0);
  };

  return (
    <div id="products-section" className="py-4">
      <div className="flex items-center justify-between mb-6">
        <h5 className="text-xl font-bold">
          {"Our Products"}
        </h5>
        <ProductFilter
          filters={filters}
          loading={loading}
          hasFilterChanges={hasFilterChanges}
          handleFilterChange={handleFilterChange}
          applyFilters={applyFilters}
          resetFilters={resetFilters}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </div>

      <div className="w-full">
        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(itemsPerPage)].map((_, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-sm p-4 h-80 animate-pulse border border-gray-100"
              >
                <div className="w-full h-48 bg-gray-200 mb-4 rounded-md"></div>
                <div className="h-4 bg-gray-200 rounded-md mb-2 w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded-md w-1/2 mb-2"></div>
                <div className="h-6 bg-gray-200 rounded-md w-1/3 mt-4"></div>
              </div>
            ))}
          </div>
        )}

        {/* Product List */}
        {!loading && (
          <>
            {currentItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {currentItems.map((item) => {
                  if (item.isActive === true) {
                    return (
                      <div key={item._id} className="w-full">
                        <Product product={item} />
                      </div>
                    )
                  }
                })}
              </div>
            ) : (
              <div className="w-full flex flex-col justify-center items-center py-16 bg-white rounded-lg shadow-sm">
                <img
                  className="w-full h-full max-h-[200px] object-contain mb-6 opacity-70"
                  src={NoProduct}
                  alt="No product"
                />
                <h1 className="text-2xl font-semibold text-gray-800 mb-2">
                  No Products Found
                </h1>
                {/* <p className="text-gray-500 max-w-md text-center">
                  We couldn't find any products matching your current criteria.
                  Try adjusting your filters or browse a different category.
                </p> */}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AllProducts;
