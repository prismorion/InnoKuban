import { useState } from 'react';
import NavBar from '../components/ui/NavBar';
import Footer from '../components/ui/Footer';
import styles from './Community.module.css';

const PEOPLE = [
    { name: 'Михаил К.',  init: 'МК', uni: 'КубГТУ', track: 'Backend, Python',         interests: ['Backend','Python','SQL'],          city: 'Краснодар',  score: 84, color: 'linear-gradient(135deg,#6366f1,#8b5cf6)' },
    { name: 'Дарья В.',   init: 'ДВ', uni: 'КубГУ',  track: 'UI / Дизайн',             interests: ['UI','Figma','UX'],                  city: 'Краснодар',  score: 81, color: 'linear-gradient(135deg,#ec4899,#f97316)' },
    { name: 'Павел Л.',   init: 'ПЛ', uni: 'КубГТУ', track: 'Маркетинг, контент',      interests: ['Маркетинг','Контент','Pitch'],      city: 'Сочи',       score: 78, color: 'linear-gradient(135deg,#10b981,#06b6d4)' },
    { name: 'Анна С.',    init: 'АС', uni: 'КубГАУ', track: 'ML / Data Science',       interests: ['ML','Python','Math'],               city: 'Краснодар',  score: 74, color: 'linear-gradient(135deg,#f59e0b,#ef4444)' },
    { name: 'Олег Т.',    init: 'ОТ', uni: 'КубГУ',  track: 'Frontend, React',         interests: ['Frontend','React','TypeScript'],    city: 'Анапа',      score: 71, color: 'linear-gradient(135deg,#3b82f6,#06b6d4)' },
    { name: 'Юлия М.',    init: 'ЮМ', uni: 'КубГТУ', track: 'Product manager',         interests: ['PM','Аналитика','UX'],              city: 'Краснодар',  score: 68, color: 'linear-gradient(135deg,#8b5cf6,#ec4899)' },
    { name: 'Никита З.',  init: 'НЗ', uni: 'КубГАУ', track: 'Agritech-инженер',        interests: ['Agritech','IoT','Hardware'],        city: 'Тимашёвск',  score: 67, color: 'linear-gradient(135deg,#65a30d,#10b981)' },
    { name: 'Светлана Б.',init: 'СБ', uni: 'КубГМУ', track: 'Биотехнологии',           interests: ['Биотех','Лаб','R&D'],               city: 'Краснодар',  score: 64, color: 'linear-gradient(135deg,#06b6d4,#3b82f6)' },
    { name: 'Игорь Ш.',   init: 'ИШ', uni: 'КубГТУ', track: 'DevOps / Cloud',          interests: ['DevOps','Docker','AWS'],            city: 'Краснодар',  score: 61, color: 'linear-gradient(135deg,#475569,#1e293b)' },
];

const SECTORS = ['Все', 'IT', 'Дизайн', 'Маркетинг', 'Agritech', 'Наука'];

const map = (i) => {
    if (['Backend','Python','SQL','Frontend','React','TypeScript','DevOps','Docker','AWS'].includes(i)) return 'IT';
    if (['UI','Figma','UX'].includes(i)) return 'Дизайн';
    if (['Маркетинг','Контент','Pitch','PM','Аналитика'].includes(i)) return 'Маркетинг';
    if (['Agritech','IoT','Hardware'].includes(i)) return 'Agritech';
    if (['Биотех','Лаб','R&D','ML','Math'].includes(i)) return 'Наука';
    return null;
};

function Community() {
    const [filter, setFilter] = useState('Все');
    const [q, setQ] = useState('');

    const filtered = PEOPLE.filter((p) => {
        const sectors = p.interests.map(map).filter(Boolean);
        if (filter !== 'Все' && !sectors.includes(filter)) return false;
        if (q && !(p.name + p.track + p.uni + p.city + p.interests.join(' ')).toLowerCase().includes(q.toLowerCase())) return false;
        return true;
    });

    return (
        <>
            <NavBar />
            <main className={styles.main}>
                <section className={styles.header}>
                    <div className={styles.container}>
                        <span className={styles.tag}>Сообщество · 12 400+ участников</span>
                        <h1 className={styles.title}>Найдите команду или коллегу</h1>
                        <p className={styles.lead}>
                            Совместимость рассчитывается AI-Мэтчингом: чем сильнее ваши навыки
                            дополняют друг друга, тем выше score.
                        </p>
                    </div>
                </section>

                <section className={styles.container}>
                    <div className={styles.filters}>
                        <div className={styles.searchBox}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Имя, вуз, навык, город…" />
                        </div>
                        <div className={styles.chips}>
                            {SECTORS.map((s) => (
                                <button key={s} className={`${styles.chip} ${filter === s ? styles.chipActive : ''}`} onClick={() => setFilter(s)}>{s}</button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.grid}>
                        {filtered.map((p) => (
                            <article key={p.name} className={styles.card}>
                                <div className={styles.top}>
                                    <div className={styles.avatar} style={{ background: p.color }}>{p.init}</div>
                                    <div className={styles.score}>{p.score}% совм.</div>
                                </div>
                                <div className={styles.name}>{p.name}</div>
                                <div className={styles.sub}>{p.uni} · {p.city}</div>
                                <div className={styles.track}>{p.track}</div>
                                <div className={styles.skillRow}>
                                    {p.interests.map((i) => <span key={i} className={styles.skill}>{i}</span>)}
                                </div>
                                <div className={styles.foot}>
                                    <button className={styles.btn}>Написать</button>
                                    <button className={styles.btnGhost}>В команду</button>
                                </div>
                            </article>
                        ))}
                    </div>

                    {filtered.length === 0 && <div className={styles.empty}>Никого не найдено. Попробуйте сбросить фильтры.</div>}
                </section>
            </main>
            <Footer />
        </>
    );
}

export default Community;
