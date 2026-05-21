import NavBar from '../components/ui/NavBar';
import Footer from '../components/ui/Footer';
import styles from './Analytics.module.css';

const kpis = [
    { label: 'Закрыто стажировок за месяц', value: '482', delta: '+12%', up: true },
    { label: 'Средний срок поиска кандидата', value: '11 дн.', delta: '−3 дн.', up: true },
    { label: 'Кадровый дефицит региона', value: '14 200', delta: '+4%', up: false },
    { label: 'Доля молодёжи (18–25) в резерве', value: '63%', delta: '+2 пп.', up: true },
];

const cities = [
    { name: 'Краснодар', value: 4280, share: 100 },
    { name: 'Сочи', value: 2140, share: 50 },
    { name: 'Новороссийск', value: 1320, share: 31 },
    { name: 'Анапа', value: 880, share: 21 },
    { name: 'Армавир', value: 720, share: 17 },
    { name: 'Темрюк', value: 510, share: 12 },
    { name: 'Геленджик', value: 470, share: 11 },
    { name: 'Тихорецк', value: 320, share: 8 },
];

const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
const supply  = [320, 380, 410, 460, 520, 540, 510, 530, 600, 640, 690, 720];
const demand  = [410, 440, 470, 510, 580, 620, 640, 660, 700, 760, 820, 880];

const skillGaps = [
    { name: 'Data Science / ML', gap: 92, demand: '↑ высокий', sector: 'IT' },
    { name: 'Цифровое сельское хозяйство', gap: 81, demand: '↑ высокий', sector: 'Агро' },
    { name: 'Кибербезопасность', gap: 74, demand: '↑ высокий', sector: 'IT' },
    { name: 'Бережливое производство', gap: 68, demand: '→ средний', sector: 'Промышленность' },
    { name: 'Цифровой маркетинг туризма', gap: 61, demand: '→ средний', sector: 'Туризм' },
    { name: 'Биотехнологии', gap: 55, demand: '→ средний', sector: 'Наука' },
    { name: 'UX/UI дизайн', gap: 47, demand: '→ средний', sector: 'IT' },
    { name: 'Логистика последней мили', gap: 39, demand: '↓ снижается', sector: 'Логистика' },
];

const universities = [
    { name: 'КубГТУ', students: 2340, color: '#6366f1' },
    { name: 'КубГУ', students: 1980, color: '#8b5cf6' },
    { name: 'КубГАУ', students: 1640, color: '#10b981' },
    { name: 'КубГМУ', students: 980, color: '#ef4444' },
    { name: 'КГИК', students: 540, color: '#f59e0b' },
];
const totalUni = universities.reduce((a, b) => a + b.students, 0);

function Analytics() {
    return (
        <>
            <NavBar />
            <main className={styles.main}>
                <section className={styles.header}>
                    <div className={styles.container}>
                        <span className={styles.tag}>Региональная аналитика · 2026 Q2</span>
                        <h1 className={styles.title}>Кадровый пульс Кубани</h1>
                        <p className={styles.lead}>
                            Сводные данные по стажировкам, кадровому дефициту и распределению
                            талантов в Краснодарском крае. Обновляется ежедневно.
                        </p>
                    </div>
                </section>

                <section className={styles.container}>
                    <div className={styles.kpiGrid}>
                        {kpis.map((k) => (
                            <div key={k.label} className={styles.kpi}>
                                <span className={styles.kpiLabel}>{k.label}</span>
                                <span className={styles.kpiValue}>{k.value}</span>
                                <span className={`${styles.kpiDelta} ${k.up ? styles.kpiUp : styles.kpiDown}`}>
                                    {k.delta} · мес/мес
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className={styles.row}>
                        <div className={`${styles.card} ${styles.cardWide}`}>
                            <div className={styles.cardHeader}>
                                <div>
                                    <h3 className={styles.cardTitle}>Спрос vs Предложение</h3>
                                    <span className={styles.cardSub}>Открытые позиции против активных кандидатов</span>
                                </div>
                                <div className={styles.legend}>
                                    <span><i style={{ background: '#6366f1' }} /> Кандидаты</span>
                                    <span><i style={{ background: '#ef4444' }} /> Вакансии</span>
                                </div>
                            </div>
                            <LineChart months={months} series={[
                                { values: supply, color: '#6366f1' },
                                { values: demand, color: '#ef4444' },
                            ]} />
                        </div>

                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <div>
                                    <h3 className={styles.cardTitle}>Кадровый резерв по вузам</h3>
                                    <span className={styles.cardSub}>Активные участники, всего {totalUni.toLocaleString('ru-RU')}</span>
                                </div>
                            </div>
                            <Donut items={universities} total={totalUni} />
                        </div>
                    </div>

                    <div className={styles.row}>
                        <div className={`${styles.card} ${styles.cardWide}`}>
                            <div className={styles.cardHeader}>
                                <div>
                                    <h3 className={styles.cardTitle}>Дефицит компетенций</h3>
                                    <span className={styles.cardSub}>ТОП-8 нехватающих навыков по индексу gap</span>
                                </div>
                            </div>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>Компетенция</th>
                                        <th>Отрасль</th>
                                        <th>Индекс дефицита</th>
                                        <th>Тренд</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {skillGaps.map((s) => (
                                        <tr key={s.name}>
                                            <td className={styles.skillName}>{s.name}</td>
                                            <td><span className={styles.sectorPill}>{s.sector}</span></td>
                                            <td>
                                                <div className={styles.gapRow}>
                                                    <div className={styles.gapTrack}>
                                                        <div className={styles.gapFill} style={{ width: `${s.gap}%` }} />
                                                    </div>
                                                    <span className={styles.gapValue}>{s.gap}</span>
                                                </div>
                                            </td>
                                            <td className={styles.demand}>{s.demand}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <div>
                                    <h3 className={styles.cardTitle}>География спроса</h3>
                                    <span className={styles.cardSub}>Открытые стажировки</span>
                                </div>
                            </div>
                            <div className={styles.bars}>
                                {cities.map((c) => (
                                    <div key={c.name} className={styles.barRow}>
                                        <span className={styles.barCity}>{c.name}</span>
                                        <div className={styles.barTrack}>
                                            <div className={styles.barFill} style={{ width: `${c.share}%` }} />
                                        </div>
                                        <span className={styles.barNum}>{c.value}</span>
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

function LineChart({ months, series }) {
    const W = 720, H = 240, padL = 40, padR = 20, padT = 16, padB = 28;
    const all = series.flatMap((s) => s.values);
    const max = Math.ceil(Math.max(...all) / 100) * 100;
    const xStep = (W - padL - padR) / (months.length - 1);
    const yScale = (v) => H - padB - ((v / max) * (H - padT - padB));

    const path = (vals) => vals.map((v, i) => `${i === 0 ? 'M' : 'L'} ${padL + i * xStep} ${yScale(v)}`).join(' ');
    const area = (vals) => `${path(vals)} L ${padL + (vals.length - 1) * xStep} ${H - padB} L ${padL} ${H - padB} Z`;

    const yTicks = [0, max / 4, max / 2, (3 * max) / 4, max];

    return (
        <div className={styles.chartWrap}>
            <svg viewBox={`0 0 ${W} ${H}`} className={styles.chart}>
                <defs>
                    {series.map((s, i) => (
                        <linearGradient key={i} id={`grad${i}`} x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor={s.color} stopOpacity="0.25" />
                            <stop offset="100%" stopColor={s.color} stopOpacity="0" />
                        </linearGradient>
                    ))}
                </defs>
                {yTicks.map((t, i) => (
                    <g key={i}>
                        <line x1={padL} x2={W - padR} y1={yScale(t)} y2={yScale(t)} stroke="#e0e1f5" strokeDasharray="3 4" />
                        <text x={padL - 8} y={yScale(t) + 4} fontSize="10" fill="#6b7280" textAnchor="end">{t}</text>
                    </g>
                ))}
                {months.map((m, i) => (
                    <text key={m} x={padL + i * xStep} y={H - 8} fontSize="10" fill="#6b7280" textAnchor="middle">{m}</text>
                ))}
                {series.map((s, i) => (
                    <g key={i}>
                        <path d={area(s.values)} fill={`url(#grad${i})`} />
                        <path d={path(s.values)} fill="none" stroke={s.color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                        {s.values.map((v, j) => (
                            <circle key={j} cx={padL + j * xStep} cy={yScale(v)} r="3" fill="#fff" stroke={s.color} strokeWidth="2" />
                        ))}
                    </g>
                ))}
            </svg>
        </div>
    );
}

function Donut({ items, total }) {
    const R = 60, C = 2 * Math.PI * R;
    let offset = 0;
    return (
        <div className={styles.donutWrap}>
            <svg viewBox="0 0 180 180" className={styles.donut}>
                <circle cx="90" cy="90" r={R} fill="none" stroke="#eef0ff" strokeWidth="22" />
                {items.map((it) => {
                    const len = (it.students / total) * C;
                    const seg = (
                        <circle
                            key={it.name}
                            cx="90" cy="90" r={R}
                            fill="none"
                            stroke={it.color}
                            strokeWidth="22"
                            strokeDasharray={`${len} ${C - len}`}
                            strokeDashoffset={-offset}
                            transform="rotate(-90 90 90)"
                            strokeLinecap="butt"
                        />
                    );
                    offset += len;
                    return seg;
                })}
                <text x="90" y="86" textAnchor="middle" fontSize="22" fontWeight="800" fill="#1e1b4b">{total.toLocaleString('ru-RU')}</text>
                <text x="90" y="106" textAnchor="middle" fontSize="11" fill="#6b7280">студентов</text>
            </svg>
            <div className={styles.donutLegend}>
                {items.map((it) => (
                    <div key={it.name} className={styles.legendItem}>
                        <span className={styles.legendDot} style={{ background: it.color }} />
                        <span className={styles.legendName}>{it.name}</span>
                        <span className={styles.legendNum}>{it.students.toLocaleString('ru-RU')}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Analytics;
