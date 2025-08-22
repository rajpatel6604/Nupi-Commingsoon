import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { HiMenuAlt1 } from "react-icons/hi";
import { motion } from "framer-motion";
import { wholeSalernavBarList } from "../../../constants";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../../redux/hejalSlice";
import cartImg from "../../../assets/images/icon/cart.png";
import profileImg from "../../../assets/images/icon/user.png";
import searchImg from "../../../assets/images/icon/search.png";
import { MdClose } from "react-icons/md";
import SearchProducts from "../../SearchProducts/SearchProducts";
import LogoutConfirmationModal from "./LogoutConfirmationModal";

const WholesalerHeader = () => {
  const products = useSelector((state) => state.hejal.products);
  const [showMenu, setShowMenu] = useState(true);
  const [sidenav, setSidenav] = useState(false);
  const [showUser, setShowUser] = useState(false);
  const [searchbar, setSearchbar] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const isLoggedIn = useSelector((state) => state.hejal.isLoggedIn);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let ResponsiveMenu = () => {
      if (window.innerWidth < 667) {
        setShowMenu(false);
      } else {
        setShowMenu(true);
      }
    };
    ResponsiveMenu();
    window.addEventListener("resize", ResponsiveMenu);
  }, []);

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
    setShowUser(false);
  };

  const confirmLogout = () => {
    dispatch(logout());
    setShowLogoutModal(false);
    navigate("/signin");
  };

  return (
    <div className="bg-[#fff] sticky top-0 z-50 w-full py-2 border-b-[1px] border-b-gray-200">
      <nav className="h-full px-4 max-w-container mx-auto flex items-center justify-between">
        <Link to="/wholesaler">
          <img
            src={`https://res.cloudinary.com/djnx3xdft/image/upload/v1747378707/hejal_logo_kuw2d1.png`}
            alt=""
            className="w-[120px] h-[80px] object-contain"
          />
        </Link>

        <div className="md:block sm:hidden">
          {showMenu && (
            <motion.ul
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center w-auto z-50 p-0 gap-2"
            >
              <>
                {wholeSalernavBarList.map(({ _id, title, link }) => (
                  <NavLink
                    key={_id}
                    className="flex font-normal w-20 h-6 justify-center items-center px-12 text-base text-[#000] decoration-[1px] border-r-gray-300 hoverEffect"
                    to={link}
                    state={{ data: location.pathname.split("/")[1] }}
                  >
                    <li>{title}</li>
                  </NavLink>
                ))}
              </>
            </motion.ul>
          )}
        </div>
        {sidenav && (
          <div className="fixed top-0 left-0 w-full h-screen bg-black text-gray-200 bg-opacity-80 z-50">
            <motion.div
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-[80%] h-full relative"
            >
              <div className="w-full h-full p-6 bg-black">
                <img
                  className="w-28 mb-6"
                  src={
                    "https://res.cloudinary.com/djnx3xdft/image/upload/v1747378707/hejal_logo_kuw2d1.png"
                  }
                  alt="logo"
                />
                <ul className="text-gray-200 flex flex-col gap-2">
                  {wholeSalernavBarList.map((item) => (
                    <li
                      className="font-normal items-center text-lg text-gray-200 hover:underline underline-offset-[4px] decoration-[1px] hover:text-white md:border-r-[2px] border-r-gray-300 hoverEffect last:border-r-0"
                      key={item._id}
                    >
                      <NavLink
                        to={item.link}
                        state={{ data: location.pathname.split("/")[1] }}
                        onClick={() => setSidenav(false)}
                      >
                        {item.title}
                      </NavLink>
                    </li>
                  ))}
                  {/* Add offers link in the mobile menu */}
                  <li className="font-normal items-center text-lg text-gray-200 hover:underline underline-offset-[4px] decoration-[1px] hover:text-white">
                    <NavLink
                      to="/offers"
                      onClick={() => setSidenav(false)}
                      className="flex items-center gap-2"
                    >
                      <span className="text-amber-400">Offers</span>
                    </NavLink>
                  </li>
                </ul>
              </div>
              <span
                onClick={() => setSidenav(false)}
                className="w-[32px] h-[19px] object-contain border-[1px] border-gray-300 absolute top-2 -right-10 text-gray-300 text-2xl flex justify-center items-center cursor-pointer hover:border-red-500 hover:text-red-500 duration-300"
              >
                <MdClose />
              </span>
            </motion.div>
          </div>
        )}
        <div className="flex items-center gap-3">
          <button onClick={() => setSearchbar(!searchbar)}>
            <img
              src={searchImg}
              alt="img"
              className="w-[32px] h-[19px] object-contain"
            />
          </button>
          {searchbar && (
            <div
              className="fixed top-[95px] border-t-2 border-gray-200 right-0 w-full h-screen bg-black bg-opacity-80 z-[10]"
              onClick={() => setSearchbar(false)}
            >
              <SearchProducts closeSearch={() => setSearchbar(false)} />
            </div>
          )}

          <div className="h-[80px] flex items-center profile-box relative">
            <img
              src={profileImg}
              alt="img"
              className="w-[32px] h-[19px] object-contain"
            />
            <motion.ul
              transition={{ duration: 0.5 }}
              className="absolute profile-dropdown"
            >
              {!isLoggedIn ? (
                <>
                  <Link to="/signin">
                    <li className="text-[#565656] hover:text-[#fff] hover:bg-[#000] px-4 py-1 cursor-pointer">
                      Login
                    </li>
                  </Link>
                  <Link onClick={() => setShowUser(false)} to="/signup">
                    <li className="text-[#565656] hover:text-[#fff] hover:bg-[#000] px-4 py-1 cursor-pointer">
                      Sign Up
                    </li>
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/profile">
                    <li className="text-[#565656] hover:text-[#fff] hover:bg-[#000] px-4 py-1 cursor-pointer">
                      Profile
                    </li>
                  </Link>
                  <Link to="/wishlist">
                    <li className="text-[#565656] hover:text-[#fff] hover:bg-[#000] px-4 py-1 cursor-pointer">
                      Wish List
                    </li>
                  </Link>
                  <li
                    className="text-[#565656] hover:text-[#fff] hover:bg-[#000] px-4 py-1 cursor-pointer"
                    onClick={handleLogoutClick}
                  >
                    Log Out
                  </li>
                </>
              )}
            </motion.ul>
          </div>
          <Link to="/cart">
            <div className="relative">
              <img
                src={cartImg}
                alt="img"
                className="w-[32px] h-[19px] object-contain"
              />
              <span className="absolute font-titleFont top-3 -right-2 text-xs w-4 h-4 flex items-center justify-center rounded-full bg-primeColor text-white">
                {products && products.length > 0 ? products.length : 0}
              </span>
            </div>
          </Link>
        </div>
        <HiMenuAlt1
          onClick={() => setSidenav(!sidenav)}
          className="inline-block md:hidden cursor-pointer w-8 h-6"
        />
      </nav>

      {/* Logout Confirmation Modal */}
      <LogoutConfirmationModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={confirmLogout}
      />
    </div>
  );
};

export default WholesalerHeader;
