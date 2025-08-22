import React, { useEffect, useState } from "react";
import { HiOutlineChevronRight } from "react-icons/hi";
import { useLocation } from "react-router-dom";

const Breadcrumbs = ({ prevLocation, title }) => {
  const location = useLocation();
  const [locationPath, setLocationPath] = useState("");
  useEffect(() => {
    setLocationPath(location.pathname.split("/")[1]);
  }, [location]);

  return (
    <div className="w-full py-2 xl:py-4 flex flex-col gap-3">
      <p className="text-sm font-normal text-lightText capitalize flex items-center">
        <span> Home  </span>
        <span className="px-1">
          <HiOutlineChevronRight />
        </span>
        <span className="capitalize font-semibold text-secondColor">
          {locationPath}
        </span>
      </p>
    </div>
  );
};

export default Breadcrumbs;
