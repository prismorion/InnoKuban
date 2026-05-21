import { Link } from 'react-router-dom';
import NavBar from '../components/ui/NavBar';
import Footer from '../components/ui/Footer';
import styles from './Profile.module.css';

const skills = [
    { name: 'SQL', level: 78 },
    { name: 'Python (pandas)', level: 64 },
    { name: 'Power BI / Tableau', level: 70 },
    { name: 'Аналитика продукта', level: 58 },
    { name: 'UX research', level: 41 },
    { name: 'Презентации', level: 73 },
];

const traits = [
    { label: 'Самостоятельность', value: 76 },
    { label: 'Коммуникация', value: 68 },
    { label: 'Креативность', value: 52 },
    { label: 'Внимание к деталям', value: 84 },
];

const applications = [
    { company: 'ЮгАгроАналитика', role: 'Продуктовый аналитик в агро', status: 'Собеседование', tone: 'info', date: '24 мая' },
    { company: 'Тамань.Логистика', role: 'Аналитик цепочек поставок', status: 'Резюме просмотрено', tone: 'warn', date: '22 мая' },
    { company: 'Кубанский ИТ-Парк', role: 'Junior Data Scientist', status: 'Отклик отправлен', tone: 'mute', date: '20 мая' },
    { company: 'Минобр Кубани', role: 'Координатор программ', status: 'Принято', tone: 'ok', date: '15 мая' },
];

const timeline = [
    { year: '2026', title: 'Стажировка-симуляция «Аналитик данных»', sub: 'Кубанский ИТ-Парк · 40 часов' },
    { year: '2025', title: 'Курс «Продуктовая аналитика»', sub: 'GoPractice · 6 модулей' },
    { year: '2024', title: 'Курсовая: дашборд продаж в Power BI', sub: 'КубГТУ, ИВТ, 3 курс' },
];

function Profile() {
    return (
        <>
            <NavBar />
            <main className={styles.main}>
                <section className={styles.heroBg}>
                    <div className={styles.container}>
                        <div className={styles.heroCard}>
                            <div className={styles.avatarBig}>АК</div>
                            <div className={styles.heroBody}>
                                <div className={styles.heroTop}>
                                    <div>
                                        <h1 className={styles.name}>Алина Косарева</h1>
                                        <div className={styles.subline}>3 курс КубГТУ · ИВТ · Краснодар</div>
                                    </div>
                                    <div className={styles.heroActions}>
                                        <Link to="/ai" className={styles.btnPrimary}>
                                            Обновить AI-профиль
                                        </Link>
                                        <button className={styles.btnGhost}>
                                            Поделиться
                                        </button>
                                    </div>
                                </div>

                                <div className={styles.tagRow}>
                                    <span className={styles.statusChip}>
                                        <span className={styles.dotGreen} /> В кадровом резерве региона
                                    </span>
                                    <span className={styles.tagChip}>Аналитика данных</span>
                                    <span className={styles.tagChip}>Продукт</span>
                                    <span className={styles.tagChip}>Agritech</span>
                                </div>

                                <div className={styles.statsRow}>
                                    <div>
                                        <div className={styles.statNum}>78%</div>
                                        <div className={styles.statLab}>Топ-трек: Аналитика</div>
                                    </div>
                                    <div>
                                        <div className={styles.statNum}>34</div>
                                        <div className={styles.statLab}>Подходящих стажировок</div>
                                    </div>
                                    <div>
                                        <div className={styles.statNum}>4</div>
                                        <div className={styles.statLab}>Активных откликов</div>
                                    </div>
                                    <div>
                                        <div className={styles.statNum}>92%</div>
                                        <div className={styles.statLab}>Заполненность профиля</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.container}>
                    <div className={styles.grid}>
                        <div className={styles.card}>
                            <h3 className={styles.cardTitle}>Hard skills</h3>
                            <p className={styles.cardSub}>Самооценка + результаты тестов</p>
                            <div className={styles.skillList}>
                                {skills.map((s) => (
                                    <div key={s.name} className={styles.skillRow}>
                                        <span className={styles.skillName}>{s.name}</span>
                                        <div className={styles.skillTrack}><div className={styles.skillFill} style={{ width: `${s.level}%` }} /></div>
                                        <span className={styles.skillNum}>{s.level}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className={styles.card}>
                            <h3 className={styles.cardTitle}>Soft skills</h3>
                            <p className={styles.cardSub}>Вектор от AI-Профориентатора</p>
                            <div className={styles.skillList}>
                                {traits.map((t) => (
                                    <div key={t.label} className={styles.skillRow}>
                                        <span className={styles.skillName}>{t.label}</span>
                                        <div className={styles.skillTrack}><div className={styles.skillFill} style={{ width: `${t.value}%`, background: 'linear-gradient(90deg,#10b981,#06b6d4)' }} /></div>
                                        <span className={styles.skillNum}>{t.value}</span>
                                    </div>
                                ))}
                            </div>
                            <div className={styles.callout}>
                                <b>AI-Куратор:</b> пройдите короткий SQL-тест за 15 минут — риск отсева снизится на 18%.
                            </div>
                        </div>

                        <div className={`${styles.card} ${styles.cardWide}`}>
                            <h3 className={styles.cardTitle}>Активные отклики</h3>
                            <p className={styles.cardSub}>Статус по всем заявкам</p>
                            <div className={styles.appsList}>
                                {applications.map((a, i) => (
                                    <div key={i} className={styles.appRow}>
                                        <div>
                                            <div className={styles.appCompany}>{a.company}</div>
                                            <div className={styles.appRole}>{a.role}</div>
                                        </div>
                                        <div className={styles.appRight}>
                                            <span className={`${styles.statusPill} ${styles['tone_' + a.tone]}`}>{a.status}</span>
                                            <span className={styles.appDate}>{a.date}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className={styles.card}>
                            <h3 className={styles.cardTitle}>Достижения</h3>
                            <p className={styles.cardSub}>Образование и опыт</p>
                            <div className={styles.timeline}>
                                {timeline.map((t, i) => (
                                    <div key={i} className={styles.tItem}>
                                        <span className={styles.tYear}>{t.year}</span>
                                        <div>
                                            <div className={styles.tTitle}>{t.title}</div>
                                            <div className={styles.tSub}>{t.sub}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}

export default Profile;
