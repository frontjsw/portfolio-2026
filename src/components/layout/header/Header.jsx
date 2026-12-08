import { useEffect, useState } from "react";
import "./Header.scss";
import { NavLink } from "react-router-dom";
export const Header = () => {
  const [isScroll, setIsScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`main-header ${isScroll ? "is-scroll" : ""}`}>
      <div className="header-inner">
        <NavLink to="/" className="title-wrap">
          <img className="logo" src="/assets/images/logo.svg" alt="SEUNGWON" />
        </NavLink>
        <nav className="nav-wrap">
          <ul className="nav-list">
            <li className="nav-item">
              <NavLink to="/" end className="nav-link">
                HOME
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/project" className="nav-link">
                PROJECT
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about" className="nav-link">
                ABOUT
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contact" className="nav-link">
                CONTACT
              </NavLink>
            </li>
          </ul>
        </nav>
        {/* <div className="actions-section">
          <a
            className="link-btn github-link"
            href="https://github.com/frontjsw?tab=overview&from=2025-12-01&to=2025-12-31"
            target="_blank"
            rel="noreferrer"
          >
            Github
          </a>
        </div> */}
      </div>
    </header>
  );
};
