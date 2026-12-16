import Logo from "./Logo";
import { useState, useEffect } from "react";
import { useAuth } from "../AuthContext";
import "./Navbar.css";
import "./Extras.css";

const links = [
  { name: "Home", href: "#/", route: "home" },
  { name: "About", href: "#/about", route: "about" },
  { name: "Roadmap", href: "#/roadmap", route: "roadmap" },
  { name: "Learn", href: "#/learn", route: "learn" },
  { name: "Projects", href: "#/projects", route: "projects" },
  { name: "Reviews", href: "#/reviews", route: "reviews" }, 
  { name: "Contact", href: "#/contact", route: "contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hash, setHash] = useState(window.location.hash);
  const { user, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    const onHash = () => setHash(window.location.hash);
    onScroll();
    window.addEventListener("scroll", onScroll);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  // Jis page par hon, uska link active dikhao
  const isActive = (l) => {
    if (l.route === "home")
      return hash === "" || hash === "#/" || hash === "#home";
    return hash === l.href || hash.startsWith(l.href + "/");
  };

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container navbar-inner">
        <Logo />

        <nav>
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.name}>
                <a href={link.href} className={isActive(link) ? "active" : ""}>
                  {link.name}
                </a>
              </li>
            ))}
            {user && (
              <li>
                <a
                  href="#/dashboard"
                  className={hash === "#/dashboard" ? "active" : ""}
                >
                  Dashboard
                </a>
              </li>
            )}
          </ul>
        </nav>

        {user ? (
          <div className="nav-user">
            <span className="nav-user-name">{user.name}</span>
            <button type="button" className="btn-outline" onClick={logout}>
              Logout
            </button>
          </div>
        ) : (
          <a href="#/contact" className="btn-outline">
            Start Learning
          </a>
        )}
      </div>
    </header>
  );
}

export default Navbar;
