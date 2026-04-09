import React, { useState, useEffect } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
// import SearchBar from "./pages/SearchBar";
// import Login from "./pages/Login";
import Cart from "./pages/Cart";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isDarkBg, setIsDarkBg] = useState(true);

  /* DETECT BACKGROUND COLOR */
  useEffect(() => {
    const checkBackground = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight * 0.8;

      // Hero / top = dark header (white text). Scrolled down = light header (black text).
      // Mobile menu open = always dark bar (white on dark overlay).
      const shouldBeDark = menuOpen || scrollY < heroHeight;
      setIsDarkBg(shouldBeDark);
    };

    checkBackground();
    window.addEventListener('scroll', checkBackground);
    window.addEventListener('resize', checkBackground);

    return () => {
      window.removeEventListener('scroll', checkBackground);
      window.removeEventListener('resize', checkBackground);
    };
  }, [menuOpen]);

  /* LOCK SCROLL WHEN MENU OPEN */
  useEffect(() => {
    document.body.style.overflow = (menuOpen || cartOpen) ? "hidden" : "auto";
  }, [menuOpen, cartOpen]);

  /* CLOSE MENU ON ESC */
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setCartOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  /* Reset open submenu when full menu closes */
  useEffect(() => {
    if (!menuOpen) setActiveDropdown(null);
  }, [menuOpen]);

  const closeMobileMenu = () => {
    setMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <header className={`navbar ${isDarkBg ? "dark-bg" : "light-bg"} ${menuOpen ? "menu-open" : ""}`}>

      {/* LEFT */}
      <div className="nav-left">

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="mobile-menu-icon"
          onClick={() => (menuOpen ? closeMobileMenu() : setMenuOpen(true))}
          aria-label="Toggle Menu"
        >
          {menuOpen ? (
            <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" fill="none" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
              <path d="M3 8h18v1H3zM3 15h18v1H3z" />
            </svg>
          )}
        </button>

        {/* NAV LINKS */}
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>

          <div className="mobile-menu-header">
            <Link to="/" className="mobile-menu-logo" onClick={closeMobileMenu}>
              FEAR OF GOD
            </Link>
            <button
              type="button"
              className="mobile-menu-close"
              onClick={closeMobileMenu}
              aria-label="Close menu"
            >
              ×
            </button>
          </div>

          <div className="mobile-menu-primary">
            {/* FEATURED */}
            <div className="nav-item">
              <button
                type="button"
                className="category-btn"
                aria-expanded={activeDropdown === "featured"}
                onClick={() => setActiveDropdown(activeDropdown === "featured" ? null : "featured")}
              >
                <span className="category-btn-label">FEATURED</span>
                <span className="category-btn-chevron" aria-hidden>›</span>
              </button>

              {/* DESKTOP MEGA MENU */}
              <Link to="/featured" onClick={() => setMenuOpen(false)}>FEATURED</Link>

              <div className="mega-menu">
                <div className="left">
                  <p>NEW ARRIVALS</p>
                  <p>III BASKETBALL</p>
                  <p>ESSENTIALS CLASSIC STYLES</p>
                  <p>ATHLETICS & TEAM APPAREL</p>
                  <p>ESSENTIALS</p>
                  <p>FEAR OF GOD</p>
                  <p>FOOTWEAR</p>
                </div>

                <div className="right">
                  <div className="card">
                    <img src="https://fearofgod.com/cdn/shop/files/4-5_0001_FEAROFGOD_derrickrose_31.jpg?crop=center&height=800&v=1764875000&width=600" alt="" />
                    <span>DERRICK ROSE II BASKETBALL</span>
                  </div>
                  <div className="card">
                    <img src="https://fearofgod.com/cdn/shop/files/IMAGE_20.jpg?crop=center&height=800&v=1764118205&width=600" alt="" />
                    <span>TEAM APPAREL</span>
                  </div>
                </div>
              </div>

              {/* MOBILE DROPDOWN */}
              <div className={`mobile-dropdown ${activeDropdown === 'featured' ? 'open' : ''}`}>
                <Link to="/featured" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>New Arrivals</Link>
                <Link to="/featured" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>III Basketball</Link>
                <Link to="/featured" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Essentials Classic</Link>
                <Link to="/featured" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Athletics & Team</Link>
                <Link to="/featured" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Essentials</Link>
                <Link to="/featured" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Fear of God</Link>
                <Link to="/featured" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Footwear</Link>
              </div>
            </div>

            {/* COLLECTIONS */}
            <div className="nav-item">
              <button
                type="button"
                className="category-btn"
                aria-expanded={activeDropdown === "collections"}
                onClick={() => setActiveDropdown(activeDropdown === "collections" ? null : "collections")}
              >
                <span className="category-btn-label">COLLECTIONS</span>
                <span className="category-btn-chevron" aria-hidden>›</span>
              </button>

              {/* DESKTOP MEGA MENU */}
              <Link to="/collections" onClick={() => setMenuOpen(false)}>COLLECTIONS</Link>

              <div className="mega-menu">
                <div className="left">
                  <p>SPRING</p>
                  <p>SUMMER</p>
                  <p>WINTER</p>
                </div>

                <div className="right">
                  <div className="card">
                    <video
                      src="https://fearofgod.com/cdn/shop/videos/c/vp/bfeb71e00be84cb6b93aed7773c95ee6/bfeb71e00be84cb6b93aed7773c95ee6.HD-1080p-4.8Mbps-64748301.mp4?v=0"
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                    <span>DERRICK ROSE II BASKETBALL</span>
                  </div>
                  <div className="card">
                    <img src="https://fearofgod.com/cdn/shop/files/IMAGE_11_dca8ca17-287a-4d3a-9aa3-d616a1e8ea25.jpg?crop=center&height=800&v=1765229874&width=6000" alt="" />
                    <span>TEAM APPAREL</span>
                  </div>
                </div>
              </div>

              {/* MOBILE DROPDOWN */}
              <div className={`mobile-dropdown ${activeDropdown === 'collections' ? 'open' : ''}`}>
                <Link to="/collections" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Spring</Link>
                <Link to="/collections" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Summer</Link>
                <Link to="/collections" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Winter</Link>
              </div>
            </div>

            {/* MENS */}
            <div className="nav-item">
              <button
                type="button"
                className="category-btn"
                aria-expanded={activeDropdown === "mens"}
                onClick={() => setActiveDropdown(activeDropdown === "mens" ? null : "mens")}
              >
                <span className="category-btn-label">MENS</span>
                <span className="category-btn-chevron" aria-hidden>›</span>
              </button>
              <Link to="/mens" onClick={() => setMenuOpen(false)}>MENS</Link>

              <div className="mega-menu no-image">
                <div className="left">
                  <p><Link to="/mens" onClick={() => setMenuOpen(false)}>All</Link></p>
                  <p><Link to="/mens?type=hoodie" onClick={() => setMenuOpen(false)}>Hoodie</Link></p>
                  <p><Link to="/mens?type=tshirt" onClick={() => setMenuOpen(false)}>T-Shirt</Link></p>
                  <p><Link to="/mens?type=jacket" onClick={() => setMenuOpen(false)}>Jacket</Link></p>
                  <p><Link to="/mens?type=jeans" onClick={() => setMenuOpen(false)}>Jeans</Link></p>
                </div>
              </div>

              {/* MOBILE DROPDOWN */}
              <div className={`mobile-dropdown ${activeDropdown === 'mens' ? 'open' : ''}`}>
                <Link to="/mens" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>All</Link>
                <Link to="/mens?type=hoodie" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Hoodie</Link>
                <Link to="/mens?type=tshirt" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>T-Shirt</Link>
                <Link to="/mens?type=jacket" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Jacket</Link>
                <Link to="/mens?type=jeans" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Jeans</Link>
              </div>
            </div>

            {/* WOMENS */}
            <div className="nav-item">
              <button
                type="button"
                className="category-btn"
                aria-expanded={activeDropdown === "womens"}
                onClick={() => setActiveDropdown(activeDropdown === "womens" ? null : "womens")}
              >
                <span className="category-btn-label">WOMENS</span>
                <span className="category-btn-chevron" aria-hidden>›</span>
              </button>
              <Link to="/womens" onClick={() => setMenuOpen(false)}>WOMENS</Link>

              <div className="mega-menu no-image">
                <div className="left">
                  <p><Link to="/womens" onClick={() => setMenuOpen(false)}>All</Link></p>
                  <p><Link to="/womens?type=dress" onClick={() => setMenuOpen(false)}>Dress</Link></p>
                  <p><Link to="/womens?type=top" onClick={() => setMenuOpen(false)}>Top</Link></p>
                  <p><Link to="/womens?type=jacket" onClick={() => setMenuOpen(false)}>Jacket</Link></p>
                  <p><Link to="/womens?type=jeans" onClick={() => setMenuOpen(false)}>Jeans</Link></p>
                </div>
              </div>

              {/* MOBILE DROPDOWN */}
              <div className={`mobile-dropdown ${activeDropdown === 'womens' ? 'open' : ''}`}>
                <Link to="/womens" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>All</Link>
                <Link to="/womens?type=dress" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Dress</Link>
                <Link to="/womens?type=top" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Top</Link>
                <Link to="/womens?type=jacket" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Jacket</Link>
                <Link to="/womens?type=jeans" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Jeans</Link>
              </div>
            </div>

            {/* KIDS */}
            <div className="nav-item">
              <button
                type="button"
                className="category-btn"
                aria-expanded={activeDropdown === "kids"}
                onClick={() => setActiveDropdown(activeDropdown === "kids" ? null : "kids")}
              >
                <span className="category-btn-label">KIDS</span>
                <span className="category-btn-chevron" aria-hidden>›</span>
              </button>
              <Link to="/kids" onClick={() => setMenuOpen(false)}>KIDS</Link>

              <div className="mega-menu no-image">
                <div className="left">
                  <p><Link to="/kids" onClick={() => setMenuOpen(false)}>All</Link></p>
                  <p><Link to="/kids?type=hoodie" onClick={() => setMenuOpen(false)}>Hoodie</Link></p>
                  <p><Link to="/kids?type=tshirt" onClick={() => setMenuOpen(false)}>T-Shirt</Link></p>
                  <p><Link to="/kids?type=pants" onClick={() => setMenuOpen(false)}>Pants</Link></p>
                  <p><Link to="/kids?type=dress" onClick={() => setMenuOpen(false)}>Dress</Link></p>
                </div>
              </div>

              {/* MOBILE DROPDOWN */}
              <div className={`mobile-dropdown ${activeDropdown === 'kids' ? 'open' : ''}`}>
                <Link to="/kids" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>All</Link>
                <Link to="/kids?type=hoodie" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Hoodie</Link>
                <Link to="/kids?type=tshirt" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>T-Shirt</Link>
                <Link to="/kids?type=pants" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Pants</Link>
                <Link to="/kids?type=dress" onClick={() => { setMenuOpen(false); setActiveDropdown(null); }}>Dress</Link>
              </div>
            </div>

          </div>

          <div className="mobile-menu-secondary">
            <Link to="/login" className="mobile-secondary-link" onClick={closeMobileMenu}>
              ACCOUNT
            </Link>
            <Link to="/contact" className="mobile-secondary-link" onClick={closeMobileMenu}>
              CONTACT
            </Link>
            <Link to="/client-services" className="mobile-secondary-link" onClick={closeMobileMenu}>
              CLIENT SERVICES
            </Link>
            <Link to="/legal" className="mobile-secondary-link" onClick={closeMobileMenu}>
              LEGAL NOTICES
            </Link>
            <Link to="/supply-chain" className="mobile-secondary-link" onClick={closeMobileMenu}>
              SUPPLY CHAINS ACT
            </Link>
            <Link to="/social" className="mobile-secondary-link" onClick={closeMobileMenu}>
              SOCIAL
            </Link>
          </div>

        </nav>
      </div>

      {/* LOGO */}
      <div className="logo">
        <Link to="/" className="logo-text">
          FEAR OF GOD
        </Link>
      </div>

      {/* RIGHT */}
      <div className="nav-right">

        {/* DESKTOP LINKS */}
        <Link to="/search" className="nav-link-text">SEARCH</Link>
        <Link to="/login" className="nav-link-text">ACCOUNT</Link>
        <button type="button" className="nav-link-text" onClick={() => setCartOpen(true)}>BAG</button>

        {/* MOBILE ICONS */}
        <Link to="/search" className="mobile-icon" aria-label="Search">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </Link>

        <button type="button" className="mobile-icon" aria-label="Bag" onClick={() => setCartOpen(true)}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 2L6 9H3v2h1.5L5 20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1l.5-9H21V9h-3l-3-7H9z" />
            <path d="M9 2v7h6V2" />
          </svg>
        </button>

      </div>

      {/* CART OVERLAY */}
      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />

    </header>
  );
}