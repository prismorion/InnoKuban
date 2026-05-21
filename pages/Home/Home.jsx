import { Link } from 'react-router-dom';
import NavBar from '../components/ui/NavBar';
import Footer from '../components/ui/Footer';
import styles from './Home.module.css';

const stats = [
    { value: '12 400+', label: 'участников в резерве' },
    { value: '820', label: 'открытых стажировок' },
    { value: '146', label: 'компаний-партнёров' },
    { value: '74%', label: 'студентов трудоустроены' },
];

const features = [
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2 L15 8 L21 9 L17 14 L18 21 L12 18 L6 21 L7 14 L3 9 L9 8 Z"/>
            </svg>
        ),
        tag: 'AI-Профориентатор',
        title: 'Карьерный профиль за 7 минут',
        text: 'Нейросеть превращает ответы анкеты в вектор компетенций и показывает близость к 30+ карьерным трекам.',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20 V10"/><path d="M18 20 V4"/><path d="M6 20 V14"/>
            </svg>
        ),
        tag: 'Аналитика',
        title: 'Кадровая карта региона',
        text: 'Видим, каких специалистов не хватает Кубани в каждой отрасли — от агро до IT, в реальном времени.',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="7" r="4"/><path d="M3 21 v-2 a4 4 0 0 1 4 -4 h4 a4 4 0 0 1 4 4 v2"/><path d="M16 3.13 a4 4 0 0 1 0 7.75"/><path d="M22 21 v-2 a4 4 0 0 0 -3 -3.87"/>
            </svg>
        ),
        tag: 'Мэтчинг',
        title: 'Команды без конфликтов',
        text: 'Сиамская сеть подбирает не похожих, а совместимых: разные навыки + общие цели = сильная команда.',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08 V12 a10 10 0 1 1 -5.93 -9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
        ),
        tag: 'Куратор',
        title: 'Прогноз риска отсева',
        text: 'Sequence-модель отслеживает поведение участника и подсказывает следующий шаг — раньше, чем он сдастся.',
    },
];

const sectors = [
    { name: 'Агропромышленный комплекс', share: 24, color: '#10b981' },
    { name: 'IT и цифровые технологии', share: 19, color: '#6366f1' },
    { name: 'Туризм и гостеприимство', share: 14, color: '#f59e0b' },
    { name: 'Промышленность', share: 12, color: '#ef4444' },
    { name: 'Логистика и транспорт', share: 11, color: '#8b5cf6' },
    { name: 'Здравоохранение', share: 9, color: '#06b6d4' },
    { name: 'Образование и наука', share: 7, color: '#ec4899' },
    { name: 'Креативные индустрии', share: 4, color: '#84cc16' },
];

function Home() {
    return (
        <>
            <NavBar />
            <main>
                <section className={styles.hero}>
                    <div className={styles.heroBlobs}>
                        <span className={styles.blob1} />
                        <span className={styles.blob2} />
                        <span className={styles.blob3} />
                    </div>
                    <div className={styles.container}>
                        <div className={styles.heroGrid}>
                            <div className={styles.heroContent}>
                                <span className={styles.badge}>
                                    <span className={styles.badgeDot} />
                                    Проект Краснодарского края · 2026
                                </span>
                                <h1 className={styles.heroTitle}>
                                    <span className={styles.gradientText}>ИнноКубань</span>
                                    <br/>
                                    Аналитика и кадровый <br/>
                                    резерв региона
                                </h1>
                                <p className={styles.heroLead}>
                                    Платформа соединяет студентов, предприятия и государство.
                                    Мы используем нейросети, чтобы строить карьерные траектории
                                    и закрывать кадровый дефицит Кубани — без чатов с ИИ,
                                    но с реальными ML-моделями под капотом.
                                </p>
                                <div className={styles.heroActions}>
                                    <Link to="/ai" className={styles.btnPrimary}>
                                        Попробовать AI-инструменты
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                            <line x1="5" y1="12" x2="19" y2="12"/>
                                            <polyline points="12 5 19 12 12 19"/>
                                        </svg>
                                    </Link>
                                    <Link to="/internships" className={styles.btnGhost}>
                                        Каталог стажировок
                                    </Link>
                                </div>
                                <div className={styles.heroTrust}>
                                    <div className={styles.avatarStack}>
                                        <span style={{background: 'linear-gradient(135deg,#6366f1,#8b5cf6)'}}>МК</span>
                                        <span style={{background: 'linear-gradient(135deg,#ec4899,#f97316)'}}>АС</span>
                                        <span style={{background: 'linear-gradient(135deg,#10b981,#06b6d4)'}}>ДВ</span>
                                        <span style={{background: 'linear-gradient(135deg,#f59e0b,#ef4444)'}}>ПЛ</span>
                                    </div>
                                    <span>12&nbsp;400+ молодых специалистов уже в резерве</span>
                                </div>
                            </div>

                            <div className={styles.heroVisual}>
                                <div className={styles.dashCard}>
                                    <div className={styles.dashHeader}>
                                        <span className={styles.dashTitle}>Карьерный профиль</span>
                                        <span className={styles.dashTag}>AI · live</span>
                                    </div>
                                    <div className={styles.dashUser}>
                                        <div className={styles.dashAvatar}>АК</div>
                                        <div>
                                            <div className={styles.dashName}>Алина Косарева</div>
                                            <div className={styles.dashSub}>3 курс · КубГТУ · ИВТ</div>
                                        </div>
                                    </div>
                                    <div className={styles.dashBars}>
                                        <div className={styles.bar}>
                                            <span className={styles.barLabel}>Аналитика данных</span>
                                            <div className={styles.barTrack}><div className={styles.barFill} style={{ width: '78%' }} /></div>
                                            <span className={styles.barValue}>78%</span>
                                        </div>
                                        <div className={styles.bar}>
                                            <span className={styles.barLabel}>Project management</span>
                                            <div className={styles.barTrack}><div className={styles.barFill} style={{ width: '64%' }} /></div>
                                            <span className={styles.barValue}>64%</span>
                                        </div>
                                        <div className={styles.bar}>
                                            <span className={styles.barLabel}>UX research</span>
                                            <div className={styles.barTrack}><div className={styles.barFill} style={{ width: '51%' }} /></div>
                                            <span className={styles.barValue}>51%</span>
                                        </div>
                                        <div className={styles.bar}>
                                            <span className={styles.barLabel}>Backend</span>
                                            <div className={styles.barTrack}><div className={styles.barFill} style={{ width: '22%' }} /></div>
                                            <span className={styles.barValue}>22%</span>
                                        </div>
                                    </div>
                                    <div className={styles.dashFooter}>
                                        <span>Следующий шаг: пройти SQL-тест</span>
                                        <span className={styles.dashChip}>+18% к отклику</span>
                                    </div>
                                </div>
                                <div className={styles.floatChip}>
                                    <span className={styles.dot} /> Match score: <b>86%</b>
                                </div>
                                <div className={styles.floatChip2}>
                                    Найдено стажировок: <b>34</b>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.statsSection}>
                    <div className={styles.container}>
                        <div className={styles.statsGrid}>
                            {stats.map((s) => (
                                <div key={s.label} className={styles.statCard}>
                                    <span className={styles.statValue}>{s.value}</span>
                                    <span className={styles.statLabel}>{s.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className={styles.section}>
                    <div className={styles.container}>
                        <div className={styles.sectionHeader}>
                            <span className={styles.sectionTag}>Что под капотом</span>
                            <h2 className={styles.sectionTitle}>AI-агенты</h2>
                            <p className={styles.sectionLead}>
                                Каждый AI-инструмент решает свою задачу через конкретное ML-ядро —
                                от классификатора компетенций до temporal-модели прогноза.
                            </p>
                        </div>
                        <div className={styles.featuresGrid}>
                            {features.map((f) => (
                                <div key={f.tag} className={styles.featureCard}>
                                    <div className={styles.featureIcon}>{f.icon}</div>
                                    <span className={styles.featureTag}>{f.tag}</span>
                                    <h3 className={styles.featureTitle}>{f.title}</h3>
                                    <p className={styles.featureText}>{f.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className={styles.sectorsSection}>
                    <div className={styles.container}>
                        <div className={styles.sectorsGrid}>
                            <div>
                                <span className={styles.sectionTag}>Кадровая карта Кубани</span>
                                <h2 className={styles.sectionTitle}>Где регион ищет таланты</h2>
                                <p className={styles.sectionLead}>
                                    Распределение открытых стажировок по отраслям экономики
                                    Краснодарского края. Данные обновляются ежедневно.
                                </p>
                                <Link to="/analytics" className={styles.btnOutline}>
                                    Открыть полную аналитику
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12"/>
                                        <polyline points="12 5 19 12 12 19"/>
                                    </svg>
                                </Link>
                            </div>
                            <div className={styles.sectorList}>
                                {sectors.map((s) => (
                                    <div key={s.name} className={styles.sectorRow}>
                                        <div className={styles.sectorTop}>
                                            <span className={styles.sectorName}>{s.name}</span>
                                            <span className={styles.sectorShare}>{s.share}%</span>
                                        </div>
                                        <div className={styles.sectorTrack}>
                                            <div className={styles.sectorFill} style={{ width: `${s.share * 4}%`, background: s.color }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.ctaSection}>
                    <div className={styles.container}>
                        <div className={styles.ctaCard}>
                            <div>
                                <h2 className={styles.ctaTitle}>Готовы попасть в кадровый резерв региона?</h2>
                                <p className={styles.ctaText}>
                                    Запустите AI-Профориентатор — это 7 минут, без регистрации
                                    каких-либо данных кроме того, что вы заполните сами.
                                </p>
                            </div>
                            <div className={styles.ctaActions}>
                                <Link to="/ai" className={styles.btnLight}>
                                    Запустить AI-Профориентатор
                                </Link>
                                <Link to="/community" className={styles.btnGhostLight}>
                                    Сообщество
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}

export default Home;
