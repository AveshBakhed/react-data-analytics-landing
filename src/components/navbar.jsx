import React from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

export default function NavBar() {
  const [state, setState] = React.useState(true);

  function handleClick() {
    setState((prev) => !prev);
  }

  return (
    <>
      <div className=" flex justify-between items-center h-24 max-w-[1240px] mx-auto px-4 text-white">
        <h1 className="w-full text-3xl font-bold text-[#00df9a]">REACT.</h1>
        <ul className="hidden md:flex ">
          <li className="p-4">Home</li>
          <li className="p-4">Company</li>
          <li className="p-4">Resources</li>
          <li className="p-4">About</li>
          <li className="p-4">Contact</li>
        </ul>
        <div onClick={handleClick} className="block md:hidden">
          {!state ? <AiOutlineClose size={25} /> : <AiOutlineMenu size={25} />}
        </div>
        <div
          className={
            !state
              ? " fixed top-0 left-0 w-[60%] border-r border-r-gray-900 h-full bg-[#000300] ease-in-out duration-500"
              : "fixed left-[-100%] "
          }
        >
          <h1 className="w-full text-3xl font-bold text-[#00df9a] m-4">
            REACT.
          </h1>
          <ul className="p-4 uppercase">
            <li className="p-4 border-b border-b-grey-700">Home</li>
            <li className="p-4 border-b border-b-grey-700">Company</li>
            <li className="p-4 border-b border-b-grey-700">Resources</li>
            <li className="p-4 border-b border-b-grey-700">About</li>
            <li className="p-4">Contact</li>
          </ul>
        </div>
      </div>
    </>
  );
}
