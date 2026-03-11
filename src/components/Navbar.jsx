import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import NotificationBell from "./shared/NotificationBell";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setIsLoggedIn(true);
        setUserType(parsedUser.role);
      } catch {
        setIsLoggedIn(false);
        setUserType(null);
      }
    } else {
      setIsLoggedIn(false);
      setUserType(null);
    }
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setUserType(null);
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  const NavLink = ({ to, children }) => (
    <Link
      to={to}
      className={`relative text-sm font-semibold transition-all duration-200 no-underline px-3 py-2 rounded-lg group ${isActive(to)
        ? "text-indigo-600 bg-indigo-50"
        : "text-slate-600 hover:text-indigo-600"
        }`}
    >
      {children}
      <span
        className={`absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-indigo-600 transition-all duration-300 ${isActive(to) ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0 group-hover:opacity-60 group-hover:scale-x-100"
          }`}
      />
    </Link>
  );

  const NavLinks = () => (
    <>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>

      {!isLoggedIn ? (
        <>
          <NavLink to="/login">Login</NavLink>
          <Link
            to="/register"
            className="ml-2 px-5 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full text-sm font-bold shadow-md hover:shadow-indigo-300/50 hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 no-underline"
          >
            Register
          </Link>
        </>
      ) : (
        <>
          <NotificationBell />
          <button
            onClick={handleLogout}
            className="ml-2 px-4 py-2 border border-red-200 text-red-500 rounded-full text-xs font-bold bg-red-50 cursor-pointer hover:bg-red-500 hover:text-white hover:border-red-500 transition-all duration-200"
          >
            Logout
          </button>
        </>
      )}
    </>
  );

  return (
    <nav
      className={`px-6 py-3.5 flex justify-between items-center sticky top-0 z-[1000] font-['Inter',sans-serif] transition-all duration-300 ${scrolled
        ? "bg-white/80 backdrop-blur-2xl shadow-[0_2px_24px_rgba(0,0,0,0.08)] border-b border-slate-100/80"
        : "bg-white/70 backdrop-blur-xl border-b border-indigo-50/60"
        }`}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2.5 no-underline group">
        <span className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white px-2.5 py-1 rounded-lg text-sm font-black shadow-md group-hover:shadow-indigo-300/60 group-hover:shadow-lg transition-all duration-300">
          IH
        </span>
        <span className="text-xl font-black text-slate-900">
          Intern<span className="text-indigo-600">Hub</span>
        </span>
      </Link>

      {/* Desktop Links */}
      {!isMobile && (
        <div className="flex items-center gap-1">
          <NavLinks />
        </div>
      )}

      {/* Mobile Hamburger */}
      {isMobile && (
        <>
          <button
            className="text-2xl bg-transparent border-none cursor-pointer p-2 rounded-xl hover:bg-slate-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          {menuOpen && (
            <div className="absolute top-[66px] right-4 left-4 bg-white/95 backdrop-blur-xl rounded-2xl p-5 flex flex-col gap-2 shadow-[0_20px_60px_rgba(0,0,0,0.14)] z-[2000] border border-slate-100 animate-slide-up">
              <NavLinks />
            </div>
          )}
        </>
      )}
    </nav>
  );
};

export default Navbar;
