function Logo() {
    return (
        <a href="#home" className="logo">
            <svg className="logo-svg" viewBox="0 0 44 44" fill="none">
                <defs>
                    <linearGradient id="devdash-g" x1="0" y1="0" x2="44" y2="44">
                        <stop offset="0" stopColor="#ffc107" />
                        <stop offset="1" stopColor="#ff7a00" />
                    </linearGradient>
                </defs>

                <rect width="44" height="44" rx="11" fill="url(#devdash-g)" />

                {/* speed lines */}
                <path d="M6 16h7M6 22h5M6 28h7" stroke="#0b0e14" strokeWidth="2.6" strokeLinecap="round" />

                {/* D */}
                <path
                    d="M17 11h7.5a11 11 0 0 1 0 22H17z"
                    stroke="#0b0e14"
                    strokeWidth="3.4"
                    strokeLinejoin="round"
                />

                {/* code arrow > */}
                <path
                    d="m23 17.5 4.5 4.5-4.5 4.5"
                    stroke="#0b0e14"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>

            <span className="logo-text">
                Dev<span>Dash</span>
            </span>
        </a>
    );
}

export default Logo;