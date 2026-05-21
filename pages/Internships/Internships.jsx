import { useMemo, useState } from 'react';
import NavBar from '../components/ui/NavBar';
import Footer from '../components/ui/Footer';
import styles from './Internships.module.css';

const ALL = 'Все';

const internships = [
    {
        id: 1, company: 'ЮгАгроАналитика', logo: '🌾',
        title: 'Продуктовый аналитик в агро',
        sector: 'Аналитика', city: 'Краснодар', format: 'Гибрид',
        duration: '3 месяца', stipend: '45 000 ₽',
        match: 86,
        tags: ['SQL', 'Python', 'Power BI', 'Agritech'],
        spots: 4,
    },
    {
        id: 2, company: 'Кубань.Digital', logo: '💻',
        title: 'Frontend-разработчик React',
        sector: 'IT', city: 'Краснодар', format: 'Офис',
        duration: '6 месяцев', stipend: '60 000 ₽',
        match: 72,
        tags: ['React', 'TypeScript', 'Vite', 'CSS'],
        spots: 2,
    },
    {
        id: 3, company: 'Hotel Sochi Park', logo: '🏖️',
        title: 'Менеджер по гостеприимству',
        sector: 'Туризм', city: 'Сочи', format: 'Офис',
        duration: '4 месяца', stipend: '38 000 ₽',
        match: 64,
        tags: ['Гостеприимство', 'CRM', 'English B2'],
        spots: 6,
    },
    {
        id: 4, company: 'Завод «Кубаньмаш»', logo: '⚙️',
        title: 'Инженер-технолог стажёр',
        sector: 'Промышленность', city: 'Армавир', format: 'Офис',
        duration: '6 месяцев', stipend: '50 000 ₽',
        match: 49,
        tags: ['CAD', 'Бережливое производство', 'ОТК'],
        spots: 3,
    },
    {
        id: 5, company: 'НИИ Сельхоз', logo: '🧪',
        title: 'Лаборант-исследователь',
        sector: 'Наука', city: 'Краснодар', format: 'Офис',
        duration: '5 месяцев', stipend: '32 000 ₽',
        match: 71,
        tags: ['Биохимия', 'Лаб. оборудование', 'R&D'],
        spots: 2,
    },
    {
        id: 6, company: 'Тамань.Логистика', logo: '🚛',
        title: 'Аналитик цепочек поставок',
        sector: 'Логистика', city: 'Темрюк', format: 'Гибрид',
        duration: '4 месяца', stipend: '48 000 ₽',
        match: 79,
        tags: ['Excel', 'SQL', 'Логистика', 'Optimization'],
        spots: 3,
    },
    {
        id: 7, company: 'Кубанский ИТ-Парк', logo: '🤖',
        title: 'ML-инженер (NLP)',
        sector: 'IT', city: 'Краснодар', format: 'Удалёнка',
        duration: '6 месяцев', stipend: '75 000 ₽',
        match: 58,
        tags: ['PyTorch', 'NLP', 'HuggingFace', 'Math'],
        spots: 1,
    },
    {
        id: 8, company: 'Минобр Кубани', logo: '📚',
        title: 'Координатор образовательных программ',
        sector: 'Образование', city: 'Краснодар', format: 'Офис',
        duration: '3 месяца', stipend: '34 000 ₽',
        match: 67,
        tags: ['Project management', 'Коммуникации', 'СRM'],
        spots: 5,
    },
];

const sectors = [ALL, 'IT', 'Аналитика', 'Промышленность', 'Туризм', 'Наука', 'Логистика', 'Образование'];
const cities = [ALL, 'Краснодар', 'Сочи', 'Армавир', 'Темрюк'];
const formats = [ALL, 'Офис', 'Гибрид', 'Удалёнка'];

function Internships() {
    const [sector, setSector] = useState(ALL);
    const [city, setCity] = useState(ALL);
    const [format, setFormat] = useState(ALL);
    const [search, setSearch] = useState('');

    const filtered = useMemo(() => {
        return internships.filter((i) => {
            if (sector !== ALL && i.sector !== sector) return false;
            if (city !== ALL && i.city !== city) return false;
            if (format !== ALL && i.format !== format) return false;
            if (search && !(i.title + i.company + i.tags.join(' ')).toLowerCase().includes(search.toLowerCase())) return false;
            return true;
        }).sort((a, b) => b.match - a.match);
    }, [sector, city, format, search]);

    const matchClass = (m) => {
        if (m >= 80) return styles.matchHigh;
        if (m >= 60) return styles.matchMid;
        return styles.matchLow;
    };

    return (
        <>
            <NavBar />
            <main className={styles.main}>
                <section className={styles.header}>
                    <div className={styles.container}>
                        <span className={styles.tag}>Каталог · 820 открытых стажировок</span>
                        <h1 className={styles.title}>Стажировки Кубани</h1>
                        <p className={styles.lead}>
                            Реальные позиции от компаний-партнёров региона. Match score рассчитывается
                            нейросетью на основе вашего карьерного профиля.
                        </p>
                    </div>
                </section>

                <section className={styles.container}>
                    <div className={styles.filters}>
                        <div className={styles.searchBox}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                            </svg>
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Профессия, навык, компания…"
                            />
                        </div>

                        <FilterGroup label="Отрасль" value={sector} options={sectors} onChange={setSector} />
                        <FilterGroup label="Город" value={city} options={cities} onChange={setCity} />
                        <FilterGroup label="Формат" value={format} options={formats} onChange={setFormat} />
                    </div>

                    <div className={styles.resultBar}>
                        <span><b>{filtered.length}</b> подходящих стажировок</span>
                        <span className={styles.resultSort}>Сортировка: по match score ↓</span>
                    </div>

                    <div className={styles.grid}>
                        {filtered.map((i) => (
                            <article key={i.id} className={styles.card}>
                                <div className={styles.cardTop}>
                                    <div className={styles.logo}>{i.logo}</div>
                                    <div className={`${styles.matchPill} ${matchClass(i.match)}`}>
                                        Match {i.match}%
                                    </div>
                                </div>
                                <div className={styles.cardCompany}>{i.company}</div>
                                <h3 className={styles.cardTitle}>{i.title}</h3>

                                <div className={styles.cardMeta}>
                                    <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>{i.city}</span>
                                    <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>{i.format}</span>
                                    <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>{i.duration}</span>
                                </div>

                                <div className={styles.tags}>
                                    {i.tags.map((t) => <span key={t} className={styles.skill}>{t}</span>)}
                                </div>

                                <div className={styles.cardFoot}>
                                    <div>
                                        <div className={styles.stipend}>{i.stipend}</div>
                                        <div className={styles.stipendSub}>стипендия · {i.spots} места</div>
                                    </div>
                                    <button className={styles.applyBtn}>
                                        Откликнуться
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>

                    {filtered.length === 0 && (
                        <div className={styles.empty}>
                            Ничего не найдено. Попробуйте сбросить фильтры или изменить запрос.
                        </div>
                    )}
                </section>
            </main>
            <Footer />
        </>
    );
}

function FilterGroup({ label, value, options, onChange }) {
    return (
        <div className={styles.filterGroup}>
            <span className={styles.filterLabel}>{label}</span>
            <div className={styles.chips}>
                {options.map((o) => (
                    <button
                        key={o}
                        className={`${styles.chip} ${value === o ? styles.chipActive : ''}`}
                        onClick={() => onChange(o)}
                    >
                        {o}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default Internships;
