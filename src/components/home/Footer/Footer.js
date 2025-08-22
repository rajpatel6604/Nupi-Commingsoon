import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlinePhoneEnabled, MdOutlineMailOutline } from "react-icons/md";
import ChatSupport from "../../ChatSupport/ChatSupport";

const FooterListTitle = ({ title }) => {
  return (
    <h3 className="text-lg font-semibold mb-6 relative pb-2 text-white">
      <span className="relative z-10">{title}</span>
      <span className="absolute bottom-0 left-0 w-12 h-1 bg-[#40b8ec]"></span>
    </h3>
  );
};

const Footer = () => {
  return (
    <div className="w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-16 pb-2 text-white shadow-xl border-t-4 border-[#40b8ec]">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="flex flex-col items-start">
            <div className="bg-white p-3 rounded-lg shadow-lg mb-4 transform hover:scale-105 transition duration-300">
              <img
                className="w-40 h-auto"
                src="https://res.cloudinary.com/djnx3xdft/image/upload/v1747378707/hejal_logo_kuw2d1.png"
                alt="Company Logo"
              />
            </div>
            <p className="text-white/80 mb-6 text-sm leading-relaxed">
              Exceptional clean, refined ingredients. Crafted for those who
              notice the details.
            </p>
            <h3 className="font-semibold mb-4 text-white">Connect With Us:</h3>
            <div className="flex gap-4">
              {[
                { icon: FaFacebook, link: "/", color: "#ffffff" },
                { icon: FaInstagram, link: "/", color: "#ffffff" },
                {
                  icon: FaWhatsapp,
                  link: "https://wa.me/+919913399602",
                  color: "#ffffff",
                },
              ].map(({ icon: Icon, link, color }, index) => (
                <a
                  key={index}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transform hover:scale-110 transition duration-300"
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center border border-[#40b8ec]/50 backdrop-blur-sm bg-white/10 hover:bg-[#40b8ec]/30 transition-all duration-300">
                    <Icon size={18} color={color} />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <FooterListTitle title="Quick Links" />
            <ul className="space-y-3">
              {[
                { name: "Home", link: "/" },
                { name: "Products", link: "/shop" },
                { name: "About Us", link: "/about" },
                { name: "Contact Us", link: "/contact" },
                { name: "Offers", link: "/offers" },
                { name: "Dealership", link: "/distributorinquiryForm" },
              ].map(({ name, link }, index) => (
                <li
                  key={index}
                  className="transform hover:translate-x-2 transition duration-300"
                >
                  <Link
                    to={link}
                    className="text-white/80 hover:text-[#40b8ec] transition duration-300 ease-in-out inline-block"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <FooterListTitle title="Legal" />
            <ul className="space-y-3">
              {[
                { label: "Terms & Conditions", link: "/termscondition" },
                { label: "Shipping Policy", link: "/shippingpolicy" },
                {
                  label: "Return & Exchange Policy",
                  link: "/returnandexchange",
                },
                { label: "Privacy Policy", link: "/privacypolicy" },
              ].map(({ label, link }, index) => (
                <li
                  key={index}
                  className="transform hover:translate-x-2 transition duration-300"
                >
                  <Link
                    to={link}
                    className="text-white/80 hover:text-[#40b8ec] transition duration-300 ease-in-out inline-block"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <FooterListTitle title="Get In Touch" />
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="bg-white/5 border border-[#40b8ec]/30 p-3 rounded-lg text-white flex items-center justify-center group-hover:bg-[#40b8ec]/20 transition duration-300">
                  <IoLocationOutline size={22} className="text-[#40b8ec]" />
                </div>
                <p className="text-white/80 leading-relaxed text-sm group-hover:text-white transition duration-300">
                  P/N.1812, At. Balol, Ta. & Dist. Mehsana (Guj.) - 384410
                </p>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="bg-white/5 border border-[#40b8ec]/30 p-3 rounded-lg text-white flex items-center justify-center group-hover:bg-[#40b8ec]/20 transition duration-300">
                  <MdOutlinePhoneEnabled size={22} className="text-[#40b8ec]" />
                </div>
                <p className="text-white/80 leading-relaxed group-hover:text-white transition duration-300">
                  +91 9913399602
                </p>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="bg-white/5 border border-[#40b8ec]/30 p-3 rounded-lg text-white flex items-center justify-center group-hover:bg-[#40b8ec]/20 transition duration-300">
                  <MdOutlineMailOutline size={22} className="text-[#40b8ec]" />
                </div>
                <a
                  href="mailto:hejaldetergent@gmail.com"
                  className="text-white/80 leading-relaxed group-hover:text-white transition duration-300"
                >
                  hejaldetergent@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
        {/* <ChatSupport /> */}
        {/* Copyright Section */}
        <div className="mt-8 pt-6 border-t border-white/10 text-center max-w-container mx-auto  pt-1 pb-1 flex flex-col lg:flex-row lg:justify-between items-center">
          <p className="text-titleFont font-normal pt-1 text-white/60 text-sm duration-200 text-sm flex items-center">
            Copyright © {new Date().getFullYear()} | Hejal Detergent. | All
            Rights Reserved
          </p>

          {/* Right Side - Developer Credit */}
          <p className="mt-4 lg:mt-0 pt-1 mr-5 text-sm lg:text-base flex items-center text-white/60 text-sm">
            <span className="text-white/60 text-sm">Developed by:</span>
            <a
              className="ml-1 font-normal group-hover:text-primeColor text-white/60 text-sm"
              href="https://alliedge.in/"
              target="_blank"
              rel="noreferrer"
            >
              Alliedge Technologies Pvt Ltd.
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
