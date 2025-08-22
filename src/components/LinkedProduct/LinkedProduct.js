import { useEffect, useState } from "react";
import Heading from "../home/Products/Heading";
import Product from "../home/Products/Product";
import ApiService from "../../service/ApiService";
import { apiPaths } from "../../service/apiPaths";

const LinkedProducts = ({ products }) => {
  console.log({ products });
  const [linkedProduct, setLinkedProducts] = useState([]);
  
  return (
    
    <div className="w-full pb-16">
      <Heading heading="Linked Products" />
      <div className="w-full grid grid-cols-12 xl:grid-cols-4 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2">
        {products.map((product) => (
          <div key={product.id} className="px-2 mt-4">
            <Product product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LinkedProducts;
