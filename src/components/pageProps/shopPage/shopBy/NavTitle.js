import React from "react";
import { BiCaretDown } from "react-icons/bi";

const NavTitle = ({ title, icons }) => {
  return (
    <div className="flex items-center justify-between">
      {icons ? (
        <>
          <h3 className="font-bold lg:text-[18] text-[#000]">{title}</h3>
          {icons && <BiCaretDown />}
        </>
      ) : (
        <>
          <h3 className="font-bold lg:text-[18] text-[#000]">{title}</h3>
        </>
      )}
    </div>
  );
};

export default NavTitle;
