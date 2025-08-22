// import React, { useState, useEffect } from "react";
// import NavTitle from "./NavTitle";
// import ApiService from "../../../../service/ApiService";
// import { apiPaths } from "../../../../service/apiPaths";

// const Category = ({ setSelectedCategory, selectedCategory }) => {
//   const [categories, setCategories] = useState([]);

//   useEffect(() => {
//     const fetchCategories = async () => {
//       setLoading(true);
//       try {
//         const response = await ApiService({
//           method: "GET",
//           endpoint: apiPaths.getCategories,
//         });
//         if (response?.data) {
//           setCategories(response.data);
//         } else {
//           setCategories([]);
//         }
//       } catch (error) {
//         console.error("Error fetching categories:", error);
//         setCategories([]);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchCategories();
//   }, []);

//   return (
//     <div className="w-full">
//       <NavTitle title="Shop by Category" icons={false} />
      
//     </div>
//   );
// };

// export default Category;
