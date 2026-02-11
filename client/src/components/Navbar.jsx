import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/slice/authslice";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { IoMdSunny } from "react-icons/io";
import { IoMdMoon } from "react-icons/io";
import { RiLoginCircleFill } from "react-icons/ri";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { FaAppStoreIos } from "react-icons/fa";

// Icons (you can use any icon library or SVG)
// import { 
//   SunIcon, 
//   MoonIcon, 
//   LoginIcon,
//   LogoutIcon,
//   AppIcon 
// } from "./Icons"; // Create this file or use heroicons/react

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark" ||
      (!localStorage.getItem("theme") && 
        window.matchMedia("(prefers-color-scheme: dark)").matches)
  );

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  const toggleTheme = () => {
    setDark(!dark);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow px-6 py-4 flex justify-between items-center">
      {/* Left Section - App Icon & Navigation */}
      <div className="flex items-center gap-6">
        {/* App Icon/Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-linear-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-white hidden sm:block">
            SubHub
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-4">
          <Link 
            to="/plans" 
            className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Plans
          </Link>
          {user && (
            <Link 
              to="/dashboard" 
              className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Dashboard
            </Link>
          )}
          {user?.role === "admin" && (
            <Link 
              to="/admin/subscriptions" 
              className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Admin
            </Link>
          )}
        </div>
      </div>

      {/* Right Section - Theme Toggle & Auth */}
      <div className="flex gap-3 items-center">
        {/* Theme Toggle Button with Icons */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          aria-label="Toggle theme"
        >
          {dark ? (
            <IoMdSunny className="w-5 h-5" />
          ) : (
            <IoMdMoon  className="w-5 h-5" />
          )}
        </button>

        {/* Auth Buttons */}
        {user ? (
          <div className="flex items-center gap-3">
            {/* User Info */}
            <span className="text-sm text-gray-600 dark:text-gray-300 hidden md:block">
              {user.name || user.email}
            </span>
            
            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            >
              <RiLogoutCircleRLine className="w-4 h-4" />
              <span className="hidden sm:block">Logout</span>
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            {/* Login Button */}
            <Link
              to="/login"
              className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              <RiLoginCircleFill  className="w-4 h-4" />
              <span className="hidden sm:block">Login</span>
            </Link>
            
            {/* Sign Up Button (Optional) */}
            <Link
              to="/register"
              className="flex items-center gap-2 px-4 py-2 text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}