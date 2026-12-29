import { useState } from "react";

const NAV_LINKS = [
  { label: "Dashboard", path: "/" },
  { label: "Browse Items", path: "/browse" },
  { label: "Report Item", path: "/report" },
];

function Navbar({ currentPath, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (path) => {
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button
          type="button"
          className="brand"
          onClick={() => handleLinkClick("/")}
          aria-label="CampusFind Home"
        >
          <span className="brand-mark" aria-hidden="true">
            CF
          </span>
          <span className="brand-text">
            <strong>
              Campus<span>Find</span>
            </strong>
            <small>Lost &amp; Found Portal</small>
          </span>
        </button>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.path === "/"
                ? currentPath === "/"
                : currentPath.startsWith(link.path);

            return (
              <button
                key={link.path}
                type="button"
                className={`nav-link ${isActive ? "active" : ""} ${
                  link.path === "/report" ? "nav-cta" : ""
                }`}
                onClick={() => handleLinkClick(link.path)}
              >
                {link.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
