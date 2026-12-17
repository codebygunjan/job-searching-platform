import React from "react";
import { Link } from "react-router-dom";
// import { Github, Linkedin } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="mt-10 border-t border-white/10 bg-white/5 backdrop-blur-md text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        {/* Left: Brand & Tagline */}
        <div className="max-w-xs">
          <Link to="/" className="flex items-center gap-2 mb-2 w-fit">
            <img src={logo} alt="HirePulse logo" className="h-9" />
            <span className="text-lg font-bold tracking-wide text-white">
              HirePulse
            </span>
          </Link>
          <p className="text-sm text-gray-400 leading-relaxed">
            Discover roles, save favorites, and track applications in one place.
          </p>
        </div>

        {/* Center: Quick Links */}
        <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <Link to="/applied" className="hover:text-white transition-colors">
            Applied Jobs
          </Link>
          <Link to="/saved" className="hover:text-white transition-colors">
            Saved Jobs
          </Link>
        </div>

        {/* Right: Built-By & Social Links */}
        <div className="flex flex-col md:items-end gap-2">
          <p className="text-xs text-gray-400">
            Built with React, Vite & Tailwind CSS
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/codebygunjan"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-purple-500/60 hover:text-white transition-all"
            >
              <FaGithub size={16} />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-blue-400/60 hover:text-white transition-all"
            >
              <FaLinkedin size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-white/10 py-4 px-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} HirePulse. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
