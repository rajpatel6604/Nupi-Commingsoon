import React from "react";
import visionIcon from "../../assets/images/icon/light-bulb.png";
import missionIcon from "../../assets/images/icon/target.png";

const Vision = () => {
  return (
    <section className="vision-section py-12 bg-gray-100">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <h1 className="text-2xl font-extrabold text-[#182134] text-center mb-6 uppercase">
          Our Vision & Mission
        </h1>

        {/* Intro Text */}
        <p className="lg:w-3/4 text-center mx-auto text-gray-700 text-xl leading-relaxed font-medium">
          At <span className="text-[#182134] font-semibold">Hejal Detergent</span>,  
          we are dedicated to redefining cleaning excellence with a commitment  
          to innovation, sustainability, and superior quality.  
          Our vision and mission drive us to create eco-friendly and powerful cleaning solutions  
          that enhance everyday lives.
        </p>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-12 gap-8 mt-10">
          {/* Vision */}
          <div className="lg:col-span-6 col-span-12">
            <div className="bg-white shadow-lg rounded-lg p-8 text-center border-t-4 border-primeColor">
              {/* Icon */}
              <div className="icon-box mx-auto h-20 w-20 flex items-center justify-center rounded-full bg-primeColor/10">
                <img
                  className="h-12 w-12 object-contain"
                  src={visionIcon}
                  alt="Vision Icon"
                />
              </div>

              {/* Content */}
              <h3 className="text-3xl font-bold text-primeColor mt-4">Our Vision</h3>
              <p className="text-gray-700 text-lg mt-3 leading-relaxed">
                To become a global leader in detergent manufacturing,  
                providing cutting-edge, sustainable, and eco-friendly cleaning solutions  
                that ensure a healthier home and environment.
              </p>
            </div>
          </div>

          {/* Mission */}
          <div className="lg:col-span-6 col-span-12">
            <div className="bg-white shadow-lg rounded-lg p-8 text-center border-t-4 border-secondColor">
              {/* Icon */}
              <div className="icon-box mx-auto h-20 w-20 flex items-center justify-center rounded-full bg-secondColor/10">
                <img
                  className="h-12 w-12 object-contain"
                  src={missionIcon}
                  alt="Mission Icon"
                />
              </div>

              {/* Content */}
              <h3 className="text-3xl font-bold text-secondColor mt-4">Our Mission</h3>
              <p className="text-gray-700 text-lg mt-3 leading-relaxed">
                To revolutionize cleaning solutions with powerful stain removal,  
                while remaining gentle on fabrics and safe for the environment.  
                We strive for excellence, affordability, and sustainability in every product.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;
