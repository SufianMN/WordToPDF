import React from "react";
import { useNavigate } from "react-router-dom"; // import useNavigate

function Navbar() {
  const navigate = useNavigate(); // initialize navigation

  return (
    <div className="max-w-screen-2xl mx-auto container px-6 py-3 md:px-40 shadow-lg h-16 fixed bg-blue-900 text-white">
      <div className="flex justify-between items-center h-full">
        {/* Logo */}
        <h1 className="text-3xl cursor-pointer font-bold">
          File<span className="text-3xl text-green-300">Converter</span>
        </h1>

        {/* Center buttons */}
        <div className="flex space-x-4">
          <button
            onClick={() => navigate("/image-to-pdf")} // navigate to image page
            className="bg-white text-blue-700 font-semibold px-4 py-1 rounded hover:bg-blue-100 duration-200"
          >
            Image to PDF
          </button>
          <button
            onClick={() => navigate("/word-to-pdf")} // navigate to word page
            className="bg-white text-blue-700 font-semibold px-4 py-1 rounded hover:bg-blue-100 duration-200"
          >
            Word to PDF
          </button>
        </div>

        {/* Home link */}
        <a
          href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h1 className="text-2xl cursor-pointer font-bold hover:scale-125 duration-300">
            Home
          </h1>
        </a>
      </div>
    </div>
  );
}

export default Navbar;
