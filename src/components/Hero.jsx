import "./Hero.css";
const badges = [
    {
        name: "HTML",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
        cls: "b1",
    },
    {
        name: "CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
        cls: "b2",
    },
    {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
        cls: "b3",
    },
    {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        cls: "b4",
    },
    {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
        cls: "b5",
    },
    {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
        cls: "b6",
    },
];

const dots = [
    { type: "dot", top: "8%", left: "20%", size: 5, color: "#ff9500", delay: 0, dur: 6 },
    { type: "dot", top: "20%", left: "78%", size: 4, color: "#ffc107", delay: 1, dur: 7 },
    { type: "dot", top: "35%", left: "10%", size: 6, color: "#ff7a00", delay: 2, dur: 8 },
    { type: "dot", top: "50%", left: "90%", size: 4, color: "#ffb300", delay: 0.5, dur: 6 },
    { type: "dot", top: "70%", left: "6%", size: 3, color: "#ff9500", delay: 1.5, dur: 7 },
    { type: "dot", top: "82%", left: "80%", size: 5, color: "#ffc107", delay: 2.5, dur: 8 },
    { type: "dot", top: "12%", left: "58%", size: 3, color: "#ffb300", delay: 3, dur: 6 },
    { type: "dot", top: "90%", left: "30%", size: 4, color: "#ff7a00", delay: 1.2, dur: 7 },
    { type: "dot", top: "28%", left: "36%", size: 3, color: "#ffc107", delay: 2.2, dur: 9 },
    { type: "dot", top: "62%", left: "66%", size: 3, color: "#ff9500", delay: 0.8, dur: 8 },
    { type: "hollow", top: "58%", left: "94%", size: 12, color: "#ff9500", delay: 0.3, dur: 9 },
    { type: "hollow", top: "86%", left: "12%", size: 10, color: "#ffb300", delay: 1.8, dur: 10 },
    { type: "hollow", top: "6%", left: "40%", size: 9, color: "#ff7a00", delay: 2.6, dur: 9 },
];



function Hero() {
    return (
        <section className="hero" id="home">
            <div className="container hero-inner">
                {/* LEFT SIDE */}
                <div className="hero-left">
                    <p className="hello">
                        <span className="line"></span> {"< ZERO TO DEVELOPER />"}{" "}
                        <span className="line"></span>
                    </p>

                    <h1>
                        Learn. Build. <br />
                        <span>Dash.</span>
                    </h1>

                    <h2 className="role">
                        Learn <span>HTML in 3 days</span> and <span>CSS in 4 days</span>,
                        <br />
                        then move on to JavaScript, React, Git and Node.js.
                        <br />
                        Simple lessons, real projects, zero confusion.
                    </h2>

                    <div className="hero-buttons">
                        <a href="#contact" className="btn-primary">
                            Start Learning →
                        </a>
                        <a href="#skills" className="btn-secondary">
                            View Roadmap
                        </a>
                    </div>

                    <div className="path-chips">
                        <span>HTML · 3 Days</span>
                        <span>CSS · 3-4 Days</span>
                        <span>JavaScript, React &amp; more</span>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="hero-right">
                    {/* concentric rings */}
                    <svg className="bg-rings" viewBox="0 0 640 640" fill="none">
                        <circle cx="320" cy="320" r="130" className="r-thin" />
                        <circle cx="320" cy="320" r="180" className="r-thin" />
                        <circle cx="320" cy="320" r="235" className="r-thin r-dash" />
                        <circle cx="320" cy="320" r="290" className="r-thin" />
                        <circle cx="320" cy="320" r="315" className="r-thin r-dash" />

                        {/* orange arcs */}
                        <g className="arcs-spin">
                            <circle cx="320" cy="320" r="180" pathLength="100" className="r-orange" strokeDasharray="14 86" />
                            <circle cx="320" cy="320" r="290" pathLength="100" className="r-orange" strokeDasharray="10 90" strokeDashoffset="-45" />
                        </g>
                    </svg>

                    {/* vertical dotted lines */}
                    <div className="dot-column col-1"></div>
                    <div className="dot-column col-2"></div>

                    {/* floating dots */}
                    {dots.map((d, i) => (
                        <span
                            key={i}
                            className={`dot-float ${d.type}`}
                            style={{
                                top: d.top,
                                left: d.left,
                                width: d.size,
                                height: d.size,
                                "--c": d.color,
                                animationDelay: `${d.delay}s`,
                                animationDuration: `${d.dur}s`,
                            }}
                        ></span>
                    ))}

                    <div className="ring"></div>
                    <img src="/robot.png" alt="DevDash robot" className="robot" />
                    {badges.map((b) => (
                        <div key={b.name} className={`tech-badge ${b.cls}`}>
                            {b.icon ? (
                                <img src={b.icon} alt={b.name} className="badge-icon" />
                            ) : (
                                <span className="badge-emoji">{b.emoji}</span>
                            )}
                            {b.name}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Hero;