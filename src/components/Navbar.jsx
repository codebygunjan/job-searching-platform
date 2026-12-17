import { MenuIcon, X } from "lucide-react";
import React, { useState } from "react";
import logo from "../assets/logo.png";
import { NavLink, useNavigate } from "react-router-dom";
import { UserButton, useClerk, useUser } from "@clerk/react";

const Navbar = ({ savedJobs, appliedJobs }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Applied Jobs", path: "/applied" },
    { name: "Saved Jobs", path: "/saved" },
  ];

  const { openSignIn } = useClerk();
  const { user } = useUser();

  return (
    <nav className="fixed top-0 left-0 w-full z-1 flex items-center justify-between px-6 py-3 backdrop-blur-2xl bg-white/5 border-b border-white/10">
      {/* Left: Logo + Name */}
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => {
          navigate("/");
        }}
      >
        <img src={logo} alt="hirePulse logo" className="h-13" />
        <span className="text-xl font-bold tracking-wide">HirePulse</span>
      </div>

      {/* Center: Nav Links */}
      <div className="hidden md:flex items-center gap-12 relative">
        {navLinks.map((link) => (
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "pb-1 font-semibold active-grad-underline text-white outline-none text-lg"
                : "pb-1 font-semibold text-gray-300 border-b-3 border-transparent outline-none text-lg"
            }
            key={link.name}
            to={link.path}
          >
            {link.name}

            {savedJobs.length > 0 && (
              <span className="absolute -top-1 -right-6 flex items-center justify-center h-5 w-5 text-xs rounded-full bg-purple-600">
                {savedJobs.length}
              </span>
            )}

            {appliedJobs.length > 0 && (
              <span
                className="
              absolute -top-1 right-31 flex items-center justify-center h-5 w-5 text-xs rounded-full bg-green-600"
              >
                {appliedJobs.length}
              </span>
            )}
          </NavLink>
        ))}
      </div>

      {/* Right: Login Button */}
      <div className="">
        <div className="hidden md:block">
          {user ? (
            <div className="flex gap-3 items-center border-muted/30 py-1 px-2 rounded">
              <UserButton />
              <span className="text-semibold">{user?.fullName}</span>
            </div>
          ) : (
            <button
              onClick={openSignIn}
              className="hidden md:block px-4 py-1.5 rounded-lg bg-gray-700  transition-all duration-300 ease-in-out hover:bg-linear-to-r from-purple-700 to-blue-400 cursor-pointer"
            >
              Login
            </button>
          )}
        </div>

        {/* mobile */}
        <div className="block md:hidden">
          <div className="absolute right-2 top-7">
            <MenuIcon onClick={() => setMenuOpen(true)} />
          </div>

          {menuOpen && (
            <div className="bg-[#1c202f] border-r-2 border-b-2 transform border-gray-700 h-100 w-85 absolute top-0 left-0 z-10">
              <span
                onClick={() => {
                  setMenuOpen(false);
                }}
                className="absolute top-10 right-5 p-1.5 rounded-full hover:bg-gray-600"
              >
                <X />
              </span>

              <div className="mt-25 flex flex-col gap-5 items-center">
                {navLinks.map((link) => (
                  <NavLink
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      isActive
                        ? "pb-1 font-semibold active-grad-underline text-white outline-none text-lg"
                        : "pb-1 font-semibold text-white/70 border-b-3 border-transparent outline-none text-lg"
                    }
                    key={link.name}
                    to={link.path}
                  >
                    {link.name}
                  </NavLink>
                ))}
                {user ? (
                  <div className="flex gap-3 items-center border-muted/30 py-1 px-2 rounded">
                    <UserButton />
                    <span className="text-semibold">{user?.fullName}</span>
                  </div>
                ) : (
                  <button
                    onClick={openSignIn}
                    className="md:hidden block px-4 py-1.5 rounded-lg bg-gray-700  transition-all duration-300 ease-in-out hover:bg-linear-to-r from-purple-700 to-blue-400 cursor-pointer"
                  >
                    Login
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
