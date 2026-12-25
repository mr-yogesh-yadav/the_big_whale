import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaBars, FaXmark, FaArrowRight } from "react-icons/fa6";
import logo from "../assets/logo.webp";
import "./Navbar.css";

const NAV_LINKS = [
  { path: "/", label: "Home" },
  { path: "/about-us", label: "About Us" },
  { path: "/opportunities", label: "Opportunities" },
  { path: "/how-it-works", label: "How It Works" },
  { path: "/blog", label: "Blog" },
  { path: "/contact", label: "Contact" },
];

function Navbar() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lastScrollY = useRef(0);

  useEffect(() => {
    setMenuOpen(false);
    setHidden(false);
    lastScrollY.current = window.scrollY;
  }, [pathname]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let rafId = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const diff = currentY - lastScrollY.current;

        setScrolled(currentY > 24);

        if (!prefersReduced) {
          const docHeight =
            document.documentElement.scrollHeight - window.innerHeight;
          const pct =
            docHeight > 0
              ? Math.min(Math.max(currentY / docHeight, 0), 1)
              : 0;
          setScrollProgress(pct);
        }

        if (currentY <= 80 || diff < -5) {
          setHidden(false);
        } else if (!menuOpen && diff > 5) {
          setHidden(true);
        }

        lastScrollY.current = currentY;
        rafId = null;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
    setHidden(false);
  };

  return (
    <header
      className={`tw-navbar ${hidden ? "tw-navbar-hidden" : ""} ${
        scrolled ? "tw-navbar-scrolled" : ""
      } ${menuOpen ? "tw-navbar-menu-open" : ""}`}
      style={{ "--nav-progress": scrollProgress.toFixed(4) }}
    >
      <div className="tw-navbar-progress" aria-hidden="true" />

      <div className="tw-navbar-container">
        <Link to="/" className="tw-navbar-logo" onClick={handleNavClick}>
          <img src={logo} alt="The Big Whale Show" />
        </Link>

        <nav
          className={`tw-nav-links ${menuOpen ? "active" : ""}`}
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map(({ path, label }, index) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              style={{ "--nav-i": index }}
              className={({ isActive }) => (isActive ? "active-link" : "")}
              onClick={handleNavClick}
            >
              {label}
            </NavLink>
          ))}

          <Link
            to="/contact"
            style={{ "--nav-i": NAV_LINKS.length }}
            className="tw-mobile-cta"
            onClick={handleNavClick}
          >
            <span>Get Started</span>
            <FaArrowRight />
          </Link>
        </nav>

        <Link to="/contact" className="tw-navbar-cta" onClick={handleNavClick}>
          <span>Get Started</span>
          <span className="tw-cta-circle">
            <FaArrowRight />
          </span>
        </Link>

        <button
          type="button"
          className="tw-menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaXmark /> : <FaBars />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;