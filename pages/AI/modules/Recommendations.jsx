import { useState } from 'react';
import styles from './modules.module.css';

const POOL = [
    { logo: '📊', title: 'Продуктовый аналитик в агро', company: 'ЮгАгроАналитика', base: 0.86, tags: ['Аналитика','Python','SQL'] },
    { logo: '🧠', title: 'Junior Data Scientist', company: 'Кубанский ИТ-Парк', base: 0.82, tags: ['Аналитика','ML'] },
    { logo: '🗺️', title: 'Стажёр-аналитик в логистике', company: 'Тамань.Логистика', base: 0.79, tags: ['Аналитика','Логистика'] },
    { logo: '🛠️', title: 'Junior QA-инженер', company: 'Кубань.Digital', base: 0.71, tags: ['Разработка','QA'] },
    { logo: '🎨', title: 'UX-исследователь в финтехе', company: 'Юг-Банк', base: 0.69, tags: ['Дизайн','UX'] },
    { logo: '💻', title: 'Frontend-стажёр React', company: 'Кубань.Digital', base: 0.65, tags: ['Разработка','Frontend'] },
    { logo: '📞', title: 'Стажёр клиентского сервиса', company: 'МТС Юг', base: 0.58, tags: ['Менеджмент'] },
    { logo: '🧪', title: 'Лаборант-исследователь', company: 'НИИ Сельхоз', base: 0.55, tags: ['Наука'] },
    { logo: '🏖️', title: 'Менеджер по гостеприимству', company: 'Hotel Sochi Park', base: 0.49, tags: ['Менеджмент','Туризм'] },
    { logo: '⚙️', title: 'Инженер-технолог стажёр', company: 'Кубаньмаш', base: 0.42, tags: ['Промышленность'] },
];

const FILTERS = ['Все', 'Аналитика', 'Разработка', 'Дизайн', 'Менеджмент', 'Наука'];

function Recommendations() {
    const [filter, setFilter] = useState('Все');
    const [boost, setBoost] = useState(50);

    const items = POOL
        .filter((p) => filter === 'Все' || p.tags.includes(filter))
        .map((p) => {
            const noise = (boost / 200) - 0.1;
            const score = Math.max(0.18, Math.min(0.97, p.base + noise + (filter !== 'Все' && p.tags.includes(filter) ? 0.05 : 0)));
            return { ...p, score };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 10);

    return (
        <div className={styles.layout}>
            <div className={styles.col}>
                <h4>Запрос к ранжировщику</h4>

                <div className={styles.formGroup}>
                    <span className={styles.label}>Профиль участника</span>
                    <select className={styles.select} defaultValue="me">
                        <option value="me">Алина Косарева · аналитика, продукт</option>
                        <option value="m">Михаил К. · разработка</option>
                        <option value="d">Дарья В. · дизайн</option>
                    </select>
                </div>

                <div className={styles.formGroup}>
                    <span className={styles.label}>Фильтр по треку</span>
                    <div className={styles.chips}>
                        {FILTERS.map((f) => (
                            <button
                                key={f}
                                className={`${styles.chip} ${filter === f ? styles.chipActive : ''}`}
                                onClick={() => setFilter(f)}
                            >{f}</button>
                        ))}
                    </div>
                </div>

                <div className={styles.sliderGroup}>
                    <span className={styles.sliderLabel}>Boost on hard skills</span>
                    <input type="range" min="0" max="100" value={boost} onChange={(e) => setBoost(+e.target.value)} className={styles.slider} />
                    <span className={styles.sliderValue}>{boost}</span>
                </div>

                <div className={styles.info}>
                    <span>🧬</span>
                    <span>
                        <b>Two-tower neural network</b>: одна башня кодирует профиль участника,
                        вторая — стажировку. На выходе — косинусная близость между векторами.
                        Топ-10 ранжируется по match score.
                    </span>
                </div>
            </div>

            <div className={styles.col}>
                <div className={styles.resultHeader}>
                    <h4 style={{ margin: 0 }}>Топ стажировок для вас</h4>
                    <span className={styles.resultMeta}>Updated · live</span>
                </div>
                <div className={styles.recList} style={{ marginTop: 14 }}>
                    {items.map((p) => (
                        <div key={p.title} className={styles.recItem}>
                            <div className={styles.recLogo}>{p.logo}</div>
                            <div className={styles.recBody}>
                                <div className={styles.recTitle}>{p.title}</div>
                                <div className={styles.recCompany}>{p.company} · {p.tags.join(' · ')}</div>
                            </div>
                            <div className={styles.recScore}>match {p.score.toFixed(2)}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Recommendations;
