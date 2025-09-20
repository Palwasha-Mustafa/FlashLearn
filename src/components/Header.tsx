import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Header: React.FC = () => {
  const navigate = useNavigate();
  const [showAbout, setShowAbout] = useState(false);
  const [showContact, setShowContact] = useState(false);

  return (
    <header className="relative flex justify-between items-center px-8 py-4 shadow-md bg-white">
      {/* ✅ Logo with Image + Text */}
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => navigate("/")}
      >
        {/* Image Logo (Add your logo in public/images folder) */}
        <img
           src="/images/logo.png"
  alt="FlashLearn Logo"
  className="w-14 h-14 object-contain" // ✅ Increased size (56px x 56px)
/>

        <span className="text-2xl font-bold text-red-500">FlashLearn</span>
      </div>

      {/* Links */}
      <nav className="hidden md:flex gap-6 items-center">
        {/* ✅ Home Link */}
        <button
          onClick={() => navigate("/")}
          className="hover:text-red-500"
        >
          Home
        </button>

        {/* ✅ About Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowAbout(!showAbout);
              setShowContact(false);
            }}
            className="hover:text-red-500"
          >
            About
          </button>
          {showAbout && (
            <div className="absolute left-0 mt-2 w-64 bg-white border rounded-lg shadow-lg p-4 text-sm text-gray-700 z-10">
              <p>
                FlashLearn is an interactive platform designed to help students
                learn through flashcards. Our goal is to make learning fun, fast,
                and effective!
              </p>
            </div>
          )}
        </div>

        {/* ✅ Contact Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowContact(!showContact);
              setShowAbout(false);
            }}
            className="hover:text-red-500 underline"
          >
            Contact
          </button>
          {showContact && (
            <div className="absolute left-0 mt-2 w-56 bg-white border rounded-lg shadow-lg p-4 text-center text-gray-700 z-10">
              <p className="font-semibold">📞 +92 300 1234567</p>
              <p className="text-xs text-gray-500 mt-1">
                Call or WhatsApp us for any query.
              </p>
            </div>
          )}
        </div>
      </nav>

      {/* Auth Buttons */}
      <div className="flex space-x-4">
        <button
          onClick={() => navigate("/login")}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          Login
        </button>
        <button
          onClick={() => navigate("/signup")}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          Sign Up
        </button>
      </div>
    </header>
  );
};

export default Header;
