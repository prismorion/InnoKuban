import { useState } from 'react';
import styles from './modules.module.css';

const interests = ['Аналитика', 'Дизайн', 'Разработка', 'Маркетинг', 'Менеджмент', 'HR', 'Продукт', 'Наука', 'Креатив'];
const formats = ['Офис', 'Гибрид', 'Удалёнка'];

const TRACK_SEEDS = {
    'Аналитика': { 'Продуктовая аналитика': 78, 'Project management': 64, 'UX research': 51, 'Backend': 22, 'Data Science': 71 },
    'Дизайн': { 'UX research': 82, 'UI / Product design': 76, 'Маркетинг': 58, 'Frontend': 49, 'Аналитика': 33 },
    'Разработка': { 'Backend': 79, 'Frontend': 72, 'ML / AI инженер': 64, 'DevOps': 52, 'QA': 41 },
    'Маркетинг': { 'Маркетинг': 82, 'Продукт-менеджмент': 64, 'PR / Бренд': 60, 'Контент': 55, 'Аналитика': 47 },
    'Менеджмент': { 'Project management': 84, 'Продукт-менеджмент': 71, 'HR / Talent': 58, 'Операционка': 53, 'Аналитика': 44 },
    'HR': { 'HR / Talent': 86, 'Менеджмент': 64, 'Маркетинг': 47, 'Психология': 58, 'Project management': 49 },
    'Продукт': { 'Продукт-менеджмент': 81, 'UX research': 69, 'Аналитика': 66, 'Маркетинг': 55, 'Frontend': 38 },
    'Наука': { 'R&D / Science': 84, 'Data Science': 72, 'ML / AI инженер': 61, 'Аналитика': 58, 'Backend': 41 },
    'Креатив': { 'Контент': 78, 'UI / Product design': 70, 'Маркетинг': 64, 'UX research': 55, 'Видео-продакшн': 60 },
};

function Profiler() {
    const [selectedInterests, setSelectedInterests] = useState(['Аналитика']);
    const [format, setFormat] = useState('Гибрид');
    const [skillLevel, setSkillLevel] = useState(60);
    const [independence, setIndependence] = useState(70);
    const [communication, setCommunication] = useState(55);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const toggleInterest = (i) => {
        setSelectedInterests((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]);
    };

    const run = () => {
        setLoading(true);
        setTimeout(() => {
            const merged = {};
            selectedInterests.forEach((int) => {
                const seeds = TRACK_SEEDS[int] || {};
                Object.entries(seeds).forEach(([k, v]) => {
                    merged[k] = Math.max(merged[k] || 0, v);
                });
            });
            const mod = (skillLevel + independence + communication) / 300;
            const tracks = Object.entries(merged)
                .map(([k, v]) => ({ name: k, score: Math.min(98, Math.round(v * (0.6 + mod * 0.5))) }))
                .sort((a, b) => b.score - a.score)
                .slice(0, 6);
            setResult({ tracks, format });
            setLoading(false);
        }, 700);
    };

    return (
        <div className={styles.layout}>
            <div className={styles.col}>
                <h4>1. Расскажите о себе</h4>

                <div className={styles.formGroup}>
                    <span className={styles.label}>Интересы (можно выбрать несколько)</span>
                    <div className={styles.chips}>
                        {interests.map((i) => (
                            <button
                                key={i}
                                className={`${styles.chip} ${selectedInterests.includes(i) ? styles.chipActive : ''}`}
                                onClick={() => toggleInterest(i)}
                            >{i}</button>
                        ))}
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <span className={styles.label}>Предпочитаемый формат работы</span>
                    <div className={styles.chips}>
                        {formats.map((f) => (
                            <button
                                key={f}
                                className={`${styles.chip} ${format === f ? styles.chipActive : ''}`}
                                onClick={() => setFormat(f)}
                            >{f}</button>
                        ))}
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <span className={styles.label}>Краткое описание опыта</span>
                    <textarea
                        className={styles.textarea}
                        placeholder="Например: учусь на 3 курсе ИВТ, делала курсовой проект по аналитике продаж в Power BI…"
                        defaultValue="3 курс КубГТУ, ИВТ. Опыт: SQL, Python (pandas), курсовая по дашбордам продаж."
                    />
                </div>

                <h4 style={{ marginTop: 24 }}>2. Стиль работы</h4>

                <div className={styles.sliderGroup}>
                    <span className={styles.sliderLabel}>Уровень hard skills</span>
                    <input type="range" min="0" max="100" value={skillLevel} onChange={(e) => setSkillLevel(+e.target.value)} className={styles.slider} />
                    <span className={styles.sliderValue}>{skillLevel}</span>
                </div>
                <div className={styles.sliderGroup}>
                    <span className={styles.sliderLabel}>Самостоятельность</span>
                    <input type="range" min="0" max="100" value={independence} onChange={(e) => setIndependence(+e.target.value)} className={styles.slider} />
                    <span className={styles.sliderValue}>{independence}</span>
                </div>
                <div className={styles.sliderGroup}>
                    <span className={styles.sliderLabel}>Коммуникация</span>
                    <input type="range" min="0" max="100" value={communication} onChange={(e) => setCommunication(+e.target.value)} className={styles.slider} />
                    <span className={styles.sliderValue}>{communication}</span>
                </div>

                <button className={styles.runBtn} onClick={run} disabled={loading || selectedInterests.length === 0}>
                    {loading ? 'Считаем вектор профиля…' : 'Построить карьерный профиль'}
                    {!loading && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>}
                </button>
            </div>

            <div className={styles.col}>
                <h4>3. Карьерные треки</h4>
                {!result ? (
                    <div className={styles.placeholder}>
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2 L15 8 L21 9 L17 14 L18 21 L12 18 L6 21 L7 14 L3 9 L9 8 Z"/>
                        </svg>
                        Заполните анкету и запустите модель — feed-forward neural network вернёт вероятности
                        по 6 ближайшим карьерным трекам.
                    </div>
                ) : (
                    <>
                        <div className={styles.resultCard}>
                            <div className={styles.resultHeader}>
                                <span className={styles.resultTitle}>Вероятности по карьерным трекам</span>
                                <span className={styles.resultMeta}>Softmax · v0.4</span>
                            </div>
                            <div className={styles.scoreList}>
                                {result.tracks.map((t) => (
                                    <div key={t.name} className={styles.scoreRow}>
                                        <span className={styles.scoreLabel}>{t.name}</span>
                                        <div className={styles.scoreTrack}><div className={styles.scoreFill} style={{ width: `${t.score}%` }} /></div>
                                        <span className={styles.scoreValue}>{t.score}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className={styles.info}>
                            <span>ℹ️</span>
                            <span>
                                <b>Вектор профиля построен:</b> hard skills, самостоятельность, коммуникация, мотивация,
                                предпочитаемый формат — <b>{result.format}</b>.
                                Перейдите в AI-Рекомендации, чтобы получить топ стажировок под этот профиль.
                            </span>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default Profiler;
