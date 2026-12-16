import { useEffect, useRef, useState } from "react";
import "./Testimonials.css";

const defaultReviews = [
    {
        id: 1,
        name: "Ayesha Khan",
        role: "HTML & CSS Learner",
        rating: 5,
        text: "I started with zero knowledge. The 3 day HTML plan made everything simple and I built my first page on day two.",
    },
    {
        id: 2,
        name: "Hamza Ali",
        role: "JavaScript Learner",
        rating: 5,
        text: "The quick notes are perfect for revision. I read them before every practice task and things finally make sense.",
    },
    {
        id: 3,
        name: "Sara Ahmed",
        role: "React Student",
        rating: 5,
        text: "A project after every topic helped me understand React instead of just memorizing it. Highly recommended.",
    },
    {
        id: 4,
        name: "Bilal Raza",
        role: "Frontend Learner",
        rating: 4,
        text: "The roadmap told me exactly what to learn next, so I never felt lost. Would love even more practice tasks.",
    },
    {
        id: 5,
        name: "Mehwish Tariq",
        role: "Full-Stack Student",
        rating: 5,
        text: "Step by step lessons and real projects gave me the confidence to build my own full-stack app.",
    },
];

const STORAGE_KEY = "devdash-reviews";

const loadCustom = () => {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
};

const initials = (name) =>
    name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join("");

function Testimonials() {
    const carouselRef = useRef(null);
    const [custom, setCustom] = useState(loadCustom);
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const [form, setForm] = useState({ name: "", rating: "5", message: "" });
    const [status, setStatus] = useState("");

    const reviews = [...custom, ...defaultReviews];
    const n = reviews.length;

    // har 5 second mein agla review
    useEffect(() => {
        if (paused) return;
        const timer = setTimeout(() => setActive((a) => (a + 1) % n), 5000);
        return () => clearTimeout(timer);
    }, [paused, n, active]);

    const next = () => setActive((a) => (a + 1) % n);
    const prev = () => setActive((a) => (a - 1 + n) % n);

    // pichla, current, agla review
    const visible = [-1, 0, 1].map((offset) => ({
        offset,
        review: reviews[(active + offset + n) % n],
    }));

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        const review = {
            id: Date.now(),
            name: form.name.trim(),
            role: "DevDash Student",
            rating: Number(form.rating),
            text: form.message.trim(),
            fresh: true,
        };

        const updated = [review, ...custom];
        setCustom(updated);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch { }
        setActive(0);
        setTimeout(() => {
            carouselRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 100);
        setForm({ name: "", rating: "5", message: "" });
        setStatus("Thank you! Your review has been added.");
        setTimeout(() => setStatus(""), 4000);
    };

    return (
        <section className="testimonials" id="testimonials">
            <div className="container">
                <div className="testi-head">
                    <p className="section-tag center">STUDENT REVIEWS</p>
                    <h2>What Students Say</h2>
                </div>

                {/* CAROUSEL */}
                <div
                    className="carousel"
                    ref={carouselRef}
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                >
                    <div className="carousel-track">
                        {visible.map(({ offset, review }) => (
                            <blockquote
                                key={review.id}
                                className={`review-card ${offset === 0 ? "center" : "side"}`}
                            >
                                {review.fresh && <span className="new-tag">NEW</span>}
                                <p className="review-text">“{review.text}”</p>

                                <footer>
                                    <span className="avatar">{initials(review.name)}</span>
                                    <div className="who">
                                        <strong>{review.name}</strong>
                                        <span>{review.role}</span>
                                    </div>
                                    <div
                                        className="stars"
                                        aria-label={`${review.rating} out of 5 stars`}
                                    >
                                        {"★".repeat(review.rating)}
                                        <em>{"★".repeat(5 - review.rating)}</em>
                                    </div>
                                </footer>
                            </blockquote>
                        ))}
                    </div>

                    <div className="carousel-controls">
                        <button type="button" className="car-btn" onClick={prev} aria-label="Previous review">
                            ‹
                        </button>
                        <div className="car-dots">
                            {reviews.map((r, i) => (
                                <button
                                    key={r.id}
                                    type="button"
                                    className={`dot-btn ${i === active ? "on" : ""}`}
                                    onClick={() => setActive(i)}
                                    aria-label={`Go to review ${i + 1}`}
                                />
                            ))}
                        </div>
                        <button type="button" className="car-btn" onClick={next} aria-label="Next review">
                            ›
                        </button>
                    </div>
                </div>

                {/* WRITE A REVIEW */}
                <div className="review-write">
                    <h3>Share Your Experience</h3>
                    <p>Learning with DevDash? Tell us how it's going and your review will join the carousel above.</p>
                    <form className="review-form" onSubmit={handleSubmit}>
                        <div className="rf-row">
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                value={form.name}
                                onChange={handleChange}
                                maxLength="40"
                                required
                            />
                            <select name="rating" value={form.rating} onChange={handleChange}>
                                <option value="5">★★★★★ — Excellent</option>
                                <option value="4">★★★★☆ — Very Good</option>
                                <option value="3">★★★☆☆ — Good</option>
                                <option value="2">★★☆☆☆ — Fair</option>
                                <option value="1">★☆☆☆☆ — Poor</option>
                            </select>
                        </div>

                        <textarea
                            name="message"
                            rows="4"
                            placeholder="What did you learn? How did DevDash help you?"
                            value={form.message}
                            onChange={handleChange}
                            maxLength="300"
                            required
                        ></textarea>

                        <button type="submit" className="btn-primary">
                            Submit Review
                        </button>

                        {status && <p className="rf-status">✅ {status}</p>}
                    </form>
                </div>
            </div>
        </section>
    );
}

export default Testimonials;