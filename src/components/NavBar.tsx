import { useState } from "react";
import { NavLink } from "react-router-dom";
import { navItems } from "../data/siteContent";
import { IconGlyph } from "./IconGlyph";
import { SoftButton } from "./SoftButton";

export function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="nav-wrap">
      <div className="container">
        <div className="nav-shell surface-panel">
          <NavLink className="brand" to="/" onClick={() => setIsOpen(false)}>
            <span className="brand-mark" aria-hidden="true">
              PJ
            </span>
            <span>
              作品集
              <small>Java 后端方向</small>
            </span>
          </NavLink>

          <nav className="nav-links" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "nav-link--active" : ""}`.trim()
                }
                to={item.href}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <SoftButton className="nav-cta" to="/content" variant="primary">
              看代表项目
            </SoftButton>
            <button
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              aria-label={isOpen ? "关闭导航菜单" : "打开导航菜单"}
              className="nav-toggle"
              type="button"
              onClick={() => setIsOpen((value) => !value)}
            >
              <IconGlyph name={isOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>

        <div
          className={`mobile-drawer surface-panel ${isOpen ? "mobile-drawer--open" : ""}`.trim()}
          id="mobile-menu"
        >
          <nav className="mobile-links" aria-label="Mobile">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                className={({ isActive }) =>
                  `mobile-link ${isActive ? "mobile-link--active" : ""}`.trim()
                }
                to={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
