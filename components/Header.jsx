export const Header = () => {
  return (
    <header className="app-header">
      <div className="app-header__content">
        <a className="app-header__brand" href="/" aria-label="Daily Flow home">
          <span className="app-header__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="m7 12.5 3.2 3.2L17.5 8"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="app-header__name">Daily Flow</span>
        </a>
        <p className="app-header__tagline">
          A little progress, every day.
        </p>
      </div>
    </header>
  );
};
