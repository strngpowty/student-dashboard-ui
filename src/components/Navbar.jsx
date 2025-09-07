import axios from "axios";
import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import {
  HomeIcon,
  BookOpenIcon,
  ChartBarIcon,
  UserIcon,
  HelpIcon,
  LogoutIcon,
  MenuIcon,
  CloseIcon,
} from "../utils/icons";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post(
        `${API_BASE_URL}/auth/logout`,
        {},
        { withCredentials: true }
      );
      navigate("/");
    } catch (err) {
      console.error("Logout failed:", err);
      alert("Something went wrong while logging out!");
    }
  };

  const linkClass = ({ isActive }) =>
    `text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium flex items-center ${
      isActive ? "text-blue-600 font-bold" : ""
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium flex items-center ${
      isActive ? "text-blue-600 font-bold" : ""
    }`;

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-blue-600 font-bold text-xl">Zapp</span>
            </div>
            {/* Desktop Menu */}
            <div className="hidden md:ml-6 md:flex md:items-center md:space-x-4">
              <NavLink to="/dashboard" className={linkClass}>
                <HomeIcon className="w-4 h-4 mr-1" />
                Home / Dashboard
              </NavLink>
              <NavLink to="/dashboard/myexams" className={linkClass}>
                <BookOpenIcon className="w-4 h-4 mr-1" />
                My Exams
              </NavLink>
              <NavLink to="/dashboard/myscores" className={linkClass}>
                <ChartBarIcon className="w-4 h-4 mr-1" />
                My Scores
              </NavLink>
              <NavLink to="/dashboard/profile" className={linkClass}>
                <UserIcon className="w-4 h-4 mr-1" />
                My Profile
              </NavLink>
            </div>
          </div>

          {/* Right Menu */}
          <div className="flex items-center">
            <div className="hidden md:flex md:items-center md:space-x-4">
              <NavLink to="/dashboard/help" className={linkClass}  onClick={(e) => e.preventDefault()}> 
                <HelpIcon className="w-4 h-4 mr-1" />
                Help & Support
              </NavLink>
              <button
                onClick={handleLogout}
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium flex items-center"
              >
                <LogoutIcon className="w-4 h-4 mr-1" />
                Logout
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {!isMenuOpen ? (
                  <MenuIcon className="block h-6 w-6" />
                ) : (
                  <CloseIcon className="block h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink to="/dashboard" className={mobileLinkClass}>
              <HomeIcon className="w-5 h-5 mr-2" />
              Home / Dashboard
            </NavLink>
            <NavLink to="/dashboard/exams" className={mobileLinkClass}>
              <BookOpenIcon className="w-5 h-5 mr-2" />
              My Exams
            </NavLink>
            <NavLink to="/dashboard/scores" className={mobileLinkClass}>
              <ChartBarIcon className="w-5 h-5 mr-2" />
              My Scores
            </NavLink>
            <NavLink to="/dashboard/profile" className={mobileLinkClass}>
              <UserIcon className="w-5 h-5 mr-2" />
              My Profile
            </NavLink>
            <NavLink to="/dashboard/help" className={mobileLinkClass} onClick={(e) => e.preventDefault()}>
              <HelpIcon className="w-5 h-5 mr-2" />
              Help & Support
            </NavLink>
            <button
              onClick={handleLogout}
              className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium flex items-center"
            >
              <LogoutIcon className="w-5 h-5 mr-2" />
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
