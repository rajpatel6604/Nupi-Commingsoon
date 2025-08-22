import React, { useEffect, useState } from "react";
import ApiService from "../../service/ApiService"; // Adjust the import path
import { apiPaths } from "../../service/apiPaths"; // Adjust the import path
import Slider from "react-slick";

const BannerSlider = () => {
  const [banners, setBanners] = useState([]);
  const [dotActive, setDotActive] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBanners = async () => {
      setLoading(true);
      try {
        const response = await ApiService({
          method: "GET",
          endpoint: apiPaths.getBanner,
        });

        if (response.success && Array.isArray(response.data)) {
          setBanners(response.data);
        } else {
          console.error("Invalid response format", response);
        }
      } catch (error) {
        console.error("Error fetching banners:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    beforeChange: (prev, next) => {
      setDotActive(next);
    },
    appendDots: (dots) => (
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "7%",
          transform: "translateY(-50%)",
        }}
      >
        <ul style={{ margin: "0px" }}> {dots} </ul>
      </div>
    ),
    customPaging: (i) => (
      <div
        style={
          i === dotActive
            ? {
                width: "30px",
                color: "#262626",
                borderRight: "3px #262626 solid",
                padding: "8px 0",
                cursor: "pointer",
              }
            : {
                width: "30px",
                color: "transparent",
                borderRight: "3px white solid",
                padding: "8px 0",
                cursor: "pointer",
              }
        }
      >
        0{i + 1}
      </div>
    ),
  };

  // if (banners.length === 0) {
  //   return <div>Loading banners...</div>;
  // }
  console.log({ banners });

  return (
    <div className="w-full bg-white">
      <Slider {...settings}>
        {loading ? (
          <div className="h-full w-full skeleton banner-skeleton"></div>
        ) : banners.length !== 0 ? (
          banners.map((bannerUrl, index) => {
            if (bannerUrl.isActive) {
              return (
                <div key={index}>
                  <img
                    className="h-full w-full"
                    alt={`Banner ${index + 1}`}
                    src={bannerUrl?.url}
                  />
                </div>
              );
            }
          })
        ) : (
          <p>Not banner</p>
        )}
      </Slider>
    </div>
  );
};

export default BannerSlider;
