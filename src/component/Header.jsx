import React from "react";
import { FaUserCircle } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";

const Header = () => {
  return (
    <div>
      <header className="bg-gray-800">
        <nav className="flex items-center justify-between max-w-7xl h-16 mx-auto px-12 text-white">
          <div className="text-3xl font-bold">BookStore</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-teal-400 transition duration-200">Home</a>
            <a href="#" className="hover:text-teal-400 transition duration-200">About Us</a>
            <a href="#" className="hover:text-teal-400 transition duration-200">New Arrivals</a>
          </div>
          <div className="flex gap-6">
            <FaUserCircle className="text-2xl hover:text-teal-400 transition duration-200" />
            <FaCartShopping className="text-2xl hover:text-teal-400 transition duration-200" />
          </div>
        </nav>
      </header>
      <section
        className="bg-[linear-gradient(to_right,rgba(0,0,0,0.1),rgba(0,0,0,0.3)),url(/images/Hero-Image.jpg)] 
        bg-cover bg-center max-w-7xl h-[500px] mx-auto flex flex-col items-center justify-center gap-4"
      >
        <h1 className="text-center text-white text-5xl font-bold">
          HSC, Honours ও Degree
        </h1>
        <h2 className="text-center text-white text-2xl font-semibold">
          পুরাতন বই কিনুন অর্ধেক দামে
        </h2>
      </section>
    </div>
  );
};

export default Header;