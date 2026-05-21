import { Link } from 'react-router-dom';
import styles from '../styles/Footer.module.css';

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    <div className={styles.brand}>
                        <div className={styles.logoLine}>
                            <div className={styles.logoMark}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M3 12 L12 3 L21 12" />
                                    <path d="M6 10 V20 H18 V10" />
                                    <circle cx="12" cy="14" r="2" />
                                </svg>
                            </div>
                            <span className={styles.brandName}>ИнноКубань</span>
                        </div>
                        <p className={styles.brandText}>
                            Цифровая платформа аналитики и кадрового резерва Краснодарского края.
                            Помогаем молодым специалистам найти стажировки, а работодателям — таланты.
                        </p>
                    </div>

                    <div>
                        <h4 className={styles.colTitle}>Навигация</h4>
                        <ul className={styles.linkList}>
                            <li><Link to="/home">Главная</Link></li>
                            <li><Link to="/internships">Стажировки</Link></li>
                            <li><Link to="/community">Сообщество</Link></li>
                            <li><Link to="/analytics">Аналитика</Link></li>
                            <li><Link to="/ai">AI-инструменты</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className={styles.colTitle}>Партнёры</h4>
                        <ul className={styles.linkList}>
                            <li>Минтруд Краснодарского края</li>
                            <li>КубГТУ, КубГУ, КубГАУ</li>
                            <li>Иннополис Кубань</li>
                            <li>Кадровый центр «Работа России»</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className={styles.colTitle}>Контакты</h4>
                        <ul className={styles.linkList}>
                            <li>г. Краснодар, ул. Красная, 35</li>
                            <li>+7 (861) 200-00-00</li>
                            <li>hello@innokuban.ru</li>
                            <li>пн–пт, 09:00–18:00</li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <span>© 2026 ИнноКубань. Хакатон-проект команды «404: Team Not Found»</span>
                    <div className={styles.bottomLinks}>
                        <a href="#">Политика конфиденциальности</a>
                        <a href="#">Условия использования</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
