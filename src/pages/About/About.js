import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Breadcrumbs from "../../components/pageProps/Breadcrumbs";
import Aboutus from "../../components/Aboutus/Aboutus.js";
import Vision from "../../components/Vision/Vision.js";

const About = () => {
  const location = useLocation();
  const [prevLocation, setPrevLocation] = useState("");
  useEffect(() => {
    setPrevLocation(location?.state?.data);
  }, [location]);
  return (
    <div className="container mx-auto px-4">
      <Breadcrumbs title="About" prevLocation={prevLocation} />
      <Aboutus />
      <Vision />
    </div>
  );
};

export default About;
