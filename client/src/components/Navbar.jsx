import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/slice/authslice";
import { toggleTheme } from "../redux/slice/themeslice";
import { Link, useNavigate } from "react-router-dom";
import { IoMdSunny } from "react-icons/io";
import { IoMdMoon } from "react-icons/io";
import { RiLoginCircleFill } from "react-icons/ri";
import { RiLogoutCircleRLine } from "react-icons/ri";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);
  const { mode } = useSelector((s) => s.theme);

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow px-6 py-4 flex justify-between items-center">
      {/* Left Section - App Icon & Navigation */}
      <div className="flex items-center gap-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-linear-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-white hidden sm:block">
            SubHub
          </span>
        </Link>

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

      <div className="flex gap-3 items-center">
        <button
          onClick={handleToggleTheme}
          className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          aria-label="Toggle theme"
        >
          {mode === "dark" ? (
            <IoMdSunny className="w-5 h-5" />
          ) : (
            <IoMdMoon className="w-5 h-5" />
          )}
        </button>

        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600 dark:text-gray-300 hidden md:block">
              {user.name || user.email}
            </span>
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
            <Link
              to="/login"
              className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              <RiLoginCircleFill className="w-4 h-4" />
              <span className="hidden sm:block">Login</span>
            </Link>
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