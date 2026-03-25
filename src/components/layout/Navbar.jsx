import { useEffect, useState } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { HiBars3BottomRight, HiOutlineXMark } from "react-icons/hi2";
import { siteMeta } from "../../data/site";

const navItems = [
  { label: "Beranda", to: "/" },
  { label: "Tentang", to: "/about" },
  { label: "Portofolio", to: "/portfolio" },
  { label: "Harga", to: "/pricing" },
  { label: "Hubungi", to: "/contact" }
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className={clsx("site-header", scrolled && "is-scrolled")}>
      <div className="container navbar">
        <Link className="brand-mark" to="/">
          <span>{siteMeta.brandPrimary}</span>
          <span>{siteMeta.brandSecondary}</span>
        </Link>

        <nav className="nav-links nav-links--desktop" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              className={({ isActive }) =>
                clsx("nav-link", isActive && "is-active")
              }
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <Link className="button button--ghost nav-cta" to="/contact">
            Hubungi Kami
          </Link>
          <button
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            className="nav-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            type="button"
          >
            {menuOpen ? <HiOutlineXMark /> : <HiBars3BottomRight />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="container mobile-nav__inner">
              <nav className="nav-links nav-links--mobile" aria-label="Mobile">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    className={({ isActive }) =>
                      clsx("nav-link", isActive && "is-active")
                    }
                    to={item.to}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
              <Link className="button" to="/contact">
                Buka Kontak
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
