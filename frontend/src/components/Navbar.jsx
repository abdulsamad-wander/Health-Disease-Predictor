import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NavBar() {
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    navigate("/login");
  };

  const handleFindCardiologists = () => {
    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude, longitude } = position.coords;
      const mapsUrl = `https://www.google.co.in/maps/search/cardiologists+or+hospitals+near+me/@${latitude},${longitude},13z/`;
      window.open(mapsUrl, "_blank");
    });
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#3f3f83] text-white shadow z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-xl font-bold flex items-center gap-2">
          💟 Heart Health
        </Link>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsNavCollapsed(!isNavCollapsed)}
          className="lg:hidden text-white focus:outline-none"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2"
            viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Menu */}
        <div className={`${isNavCollapsed ? "hidden" : "block"} w-full lg:flex lg:w-auto`}>
          <ul className="flex flex-col lg:flex-row gap-3 lg:gap-6 mt-4 lg:mt-0">

            {/* Dropdown: Assessment Forms */}
            <li className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-1 text-white hover:text-gray-300"
              >
                Assessment Forms ▼
              </button>

              {dropdownOpen && (
                <ul className="absolute bg-white text-black mt-2 rounded shadow-lg w-40">
                  <li><Link className="block px-3 py-2 hover:bg-gray-200" to="/assessment">Swift</Link></li>
                  <li><Link className="block px-3 py-2 hover:bg-gray-200" to="/assessment2">Swift 2.0</Link></li>
                  <hr />
                  <li><Link className="block px-3 py-2 hover:bg-gray-200" to="/results">Previous Results</Link></li>
                </ul>
              )}
            </li>


            <li>
              <button onClick={handleFindCardiologists} className="hover:text-gray-300">
                Find Cardiologists
              </button>
            </li>
          </ul>

          {/* Profile Dropdown */}
          <div className="relative ml-0 lg:ml-6 mt-4 lg:mt-0">
            <button
              onClick={() => setProfileDropdown(!profileDropdown)}
              className="flex items-center"
            >
              <img
                src="https://th.bing.com/th/id/OIP.58z9A9My8wXP8T2pM18stgAAAA?w=238&h=250&rs=1&pid=ImgDetMain"
                className="w-9 h-9 rounded-full border"
                alt="profile"
              />
            </button>

            {profileDropdown && (
              <ul className="absolute right-0 bg-white text-black mt-2 rounded shadow-lg w-40">
                <li><Link className="block px-3 py-2 hover:bg-gray-200" to="/profile">View Profile</Link></li>
                <li><Link className="block px-3 py-2 hover:bg-gray-200" to="/newpassword">Change Password</Link></li>
                <hr />
                <li>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-3 py-2 hover:bg-gray-200"
                  >
                    Sign Out
                  </button>
                </li>
              </ul>
            )}
          </div>
        </div>

      </div>
    </nav>
  );
}
