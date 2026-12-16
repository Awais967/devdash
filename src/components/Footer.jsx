import Logo from "./Logo";
import "./Footer.css";
import { socials } from "../Data/socials";

const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Roadmap", href: "#services" },
    { name: "Learn", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Reviews", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
];

const courses = [
    "Web Development",
    "Frontend",
    "Backend",
    "Database",
];

function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-top">
                {/* Brand */}
                <div className="footer-brand">
                    <Logo />
                    <p>
                        Learn modern web development step by step, from HTML to
                        full-stack, with simple lessons and real projects.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="footer-col">
                    <h4>Quick Links</h4>
                    <ul className="links-two-col">
                        {quickLinks.map((l) => (
                            <li key={l.name}>
                                <a href={l.href}>{l.name}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Courses */}
                <div className="footer-col">
                    <h4>Courses</h4>
                    <ul>
                        {courses.map((c) => (
                            <li key={c}>
                                <a href="#services">{c}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Follow Us */}
                <div className="footer-col">
                    <h4>Follow Us</h4>
                    <div className="footer-socials">
                        {socials.map((s) => (
                            <a
                                key={s.name}
                                href={s.href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={s.name}
                                title={s.name}
                            >
                                {s.svg}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="footer-bottom">
                <div className="container footer-bottom-inner">
                    <p>© {new Date().getFullYear()} DevDash. All rights reserved.</p>
                    <p>
                        Built with passion <span className="heart">❤️</span> and lots of
                        coffee ☕
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;