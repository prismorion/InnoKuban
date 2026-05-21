import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from '../styles/NavBar.module.css';

const navLinks = [
    { to: '/home', label: 'Главная' },
    { to: '/internships', label: 'Стажировки' },
    { to: '/community', label: 'Сообщество' },
    { to: '/analytics', label: 'Аналитика' },
    { to: '/ai', label: 'AI', isAI: true },
];

function NavBar() {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    return (
        <header className={styles.header}>
            <nav className={styles.nav}>
                <div className={styles.container}>
                    <Link to="/home" className={styles.logo}>
                        <div className={styles.logoMark}>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 12 L12 3 L21 12" />
                                <path d="M6 10 V20 H18 V10" />
                                <circle cx="12" cy="14" r="2" />
                            </svg>
                        </div>
                        <div className={styles.logoText}>
                            <span className={styles.logoTitle}>ИнноКубань</span>
                            <span className={styles.logoSubtitle}>Кадровый резерв региона</span>
                        </div>
                    </Link>

                    <button
                        className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Меню"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <div className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ''}`}>
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className={`${styles.navLink} ${location.pathname === link.to ? styles.active : ''} ${link.isAI ? styles.aiLink : ''}`}
                            >
                                {link.isAI && (
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 2 L13.5 8.5 L20 10 L13.5 11.5 L12 18 L10.5 11.5 L4 10 L10.5 8.5 Z" />
                                    </svg>
                                )}
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <Link to="/profile" className={`${styles.profileBtn} ${location.pathname === '/profile' ? styles.profileBtnActive : ''}`}>
                        <span className={styles.avatar}>АК</span>
                        <span className={styles.profileName}>Алина</span>
                    </Link>
                </div>
            </nav>
            {menuOpen && <div className={styles.overlay} onClick={() => setMenuOpen(false)} />}
        </header>
    );
}

export default NavBar;
