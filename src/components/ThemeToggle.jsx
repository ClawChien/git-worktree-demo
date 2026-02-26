function ThemeToggle({ theme, toggleTheme }) {
    return (
        <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`切換至 ${theme === 'dark' ? '淺色' : '深色'} 模式`}
            title={`切換至 ${theme === 'dark' ? '淺色' : '深色'} 模式`}
        >
            <span className="theme-toggle__icon">
                {theme === 'dark' ? '☀️' : '🌙'}
            </span>
            <style sx>{`
                .theme-toggle {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 40px;
                    height: 40px;
                    border-radius: var(--radius-md);
                    background: var(--color-bg-card);
                    border: 1px solid var(--color-border);
                    color: var(--color-text);
                    transition: all var(--transition-base);
                }
                .theme-toggle:hover {
                    background: var(--color-bg-card-hover);
                    border-color: var(--color-primary-light);
                    transform: translateY(-2px);
                    box-shadow: var(--shadow-sm);
                }
                .theme-toggle__icon {
                    font-size: 1.25rem;
                    line-height: 1;
                }
            `}</style>
        </button>
    );
}

export default ThemeToggle;
