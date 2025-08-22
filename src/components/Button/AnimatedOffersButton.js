import React from "react";
import { motion } from "framer-motion";
import { FaTag, FaPercent } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const AnimatedOffersButton = () => {
  const navigate = useNavigate();
  
  // Button hover animation variants
  const buttonVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.05,
      transition: { 
        duration: 0.2, 
        ease: "easeInOut" 
      }
    },
    tap: { 
      scale: 0.95,
      transition: { 
        duration: 0.1, 
        ease: "easeInOut" 
      }
    }
  };
  
  // Badge pulse animation
  const badgeVariants = {
    initial: { scale: 1, opacity: 0.9 },
    animate: { 
      scale: [1, 1.15, 1],
      opacity: [0.9, 1, 0.9],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        repeatType: "loop"
      }
    }
  };
  
  // Icon rotation animation
  const iconVariants = {
    initial: { rotate: 0 },
    animate: { 
      rotate: [0, -10, 10, -5, 5, 0],
      transition: {
        duration: 1,
        repeat: Infinity,
        repeatType: "loop",
        repeatDelay: 1
      }
    }
  };

  return (
    <motion.div
      className="relative"
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      animate="animate"
    >
      <motion.button
        onClick={() => navigate("/offers")}
        variants={buttonVariants}
        className="flex items-center gap-2 py-2 px-4 rounded-full bg-[#182134] text-white shadow-md"
      >
        <motion.div variants={iconVariants}>
          <FaTag className="text-white" />
        </motion.div>
        <span className="font-semibold text-sm">Offers</span>
      </motion.button>
      
      <motion.div
        variants={badgeVariants}
        className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
      >
        <FaPercent className="text-white text-xs" />
      </motion.div>
    </motion.div>
  );
};

export default AnimatedOffersButton;