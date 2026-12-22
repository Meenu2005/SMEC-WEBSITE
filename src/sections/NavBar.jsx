
import { NavLink, Link } from 'react-router-dom'
import logo from '../assets/smeclogo.webp'
import { useEffect, useState } from "react";
const navItems = [
  { name: "Home", path: "/", end: true },
  { name: "Events", path: "/events" },
  { name: "Teams", path: "/teams" },
  { name: "History", path: "/history" },
  // { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" }
]





export function useScrollNavbar() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const difference = currentScrollY - lastScrollY;

      if (currentScrollY <= 10) {
        setVisible(true);
      } else if (difference > 3) {
        setVisible(false);
      } else if (difference < -3) {
        setVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return visible;
}

function SmecEmblem() {
  return (
    <img
      className="smec-emblem"
      src={logo}
      alt="SMEC sword emblem"
    />
  )
}

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const navVisible = useScrollNavbar();


  {/* Your existing navbar content */ }

  return (
    <header
      className={`smec-nav${menuOpen ? " menu-open" : ""} ${navVisible ? "nav-visible" : "nav-hidden"}`}
    >
      <Link className="brand" to="/" aria-label="SMEC 27 home">
        <span className="brand-mark">
          <SmecEmblem />
        </span>
        <span>
          SMEC<span className="brand-year">’27</span>
        </span>
      </Link>

      <button
        className="nav-menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="smec-primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span /><span /><span />
      </button>

      <nav id="smec-primary-navigation" className="nav-links" aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            to={item.path}
            end={item.end}
            key={item.name}
            onClick={closeMenu}
            className={({ isActive }) => isActive ? "active" : ""}
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* <Link className="nav-register" to="/#register" onClick={closeMenu}>
        Register <span aria-hidden="true">↗</span>
      </Link> */}

    </header>
  )
}