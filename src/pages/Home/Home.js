import React, { useEffect, useState } from "react";
import Banner from "../../components/Banner/Banner";
import BestSellers from "../../components/home/BestSellers/BestSellers";
import NewArrivals from "../../components/home/NewArrivals/NewArrivals";
import axios from "axios";
import Aboutus from "../../components/Aboutus/Aboutus";
import Distributor from "../Distributor/Distributor";

const Home = () => {
  const [topBuyers, setTopBuyers] = useState([]);
  const [newArrived, setNewArrived] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  async function fetchProducts() {
    try {
      setIsLoading(true);
      const response = await axios.get(
        `${process.env.REACT_APP_URL}/product/home/famous`
      );
      setNewArrived(response?.data?.data.newArrived);
      setTopBuyers(response?.data?.data.topBuyers);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="w-full mx-auto">
      <Banner />
      <div className="mx-auto ">
        <Aboutus />
        <NewArrivals products={newArrived} isLoading={isLoading} />
        <Distributor />
        <BestSellers products={topBuyers} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default Home;
