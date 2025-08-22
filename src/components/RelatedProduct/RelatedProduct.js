import React, { useEffect, useState } from "react";
import Heading from "../home/Products/Heading";
import Product from "../home/Products/Product";
import ApiService from "../../service/ApiService";
import { apiPaths } from "../../service/apiPaths";

const RelatedProducts = ({ item }) => {
  const [relatedProducts, setRelatedProducts] = useState([]);
  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await ApiService({
          method: "GET",
          endpoint: `${apiPaths.getProducts}?productCategory=${item.productCategory}&p=${0}&l=${5}`,
        });
        setRelatedProducts(data?.data || []);
      } catch (err) {
        console.log(err);
      }
    }
    fetchProducts();
  }, [item]);
  return (
    
    <div className="w-full pb-16">
      <Heading heading="Related Products" />
      <div className="w-full grid grid-cols-12 xl:grid-cols-5 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2">
        {relatedProducts.map((product) => (
          <div key={product.id} className="px-2 mt-4">
            <Product product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
