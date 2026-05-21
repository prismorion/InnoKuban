import { useState } from 'react';
import styles from './modules.module.css';

const ACTIONS = [
    { date: 'сегодня · 14:21', text: 'Открыла страницу стажировки «Продуктовый аналитик»', kind: '+' },
    { date: 'вчера · 19:04', text: 'Прошла мини-тест по аналитике (84/100)', kind: '+' },
    { date: '2 дня назад', text: 'Пропустила следующий шаг — SQL-тест', kind: '−' },
    { date: '3 дня назад', text: 'Заполнила секцию «Опыт» в профиле', kind: '+' },
    { date: '5 дней назад', text: 'Получила отказ от стажировки в Кубаньмаш', kind: '−' },
    { date: '6 дней назад', text: 'Подала заявку на стажировку (4)', kind: '+' },
];

function Curator() {
    const [risk, setRisk] = useState(73);
    const [readiness, setReadiness] = useState(58);

    return (
        <div className={styles.layout}>
            <div className={styles.col}>
                <h4>Состояние участника · Алина К.</h4>

                <div className={styles.curatorGrid}>
                    <div className={styles.statTile}>
                        <div className={styles.tileLabel}>Риск отсева</div>
                        <div className={styles.tileValue} style={{ color: '#b91c1c' }}>{risk}%</div>
                        <div className={styles.tileSub}>↑ +6% за неделю</div>
                    </div>
                    <div className={styles.statTile}>
                        <div className={styles.tileLabel}>Готовность к заявке</div>
                        <div className={styles.tileValue} style={{ color: '#047857' }}>{readiness}%</div>
                        <div className={styles.tileSub}>требуется доработка профиля</div>
                    </div>
                </div>

                <div className={styles.sliderGroup}>
                    <span className={styles.sliderLabel}>Симулировать риск</span>
                    <input type="range" min="0" max="100" value={risk} onChange={(e) => setRisk(+e.target.value)} className={styles.slider} />
                    <span className={styles.sliderValue}>{risk}</span>
                </div>
                <div className={styles.sliderGroup}>
                    <span className={styles.sliderLabel}>Симулировать готовность</span>
                    <input type="range" min="0" max="100" value={readiness} onChange={(e) => setReadiness(+e.target.value)} className={styles.slider} />
                    <span className={styles.sliderValue}>{readiness}</span>
                </div>

                <h4 style={{ marginTop: 24, marginBottom: 12 }}>Журнал действий (вход модели)</h4>
                <div className={styles.timeline}>
                    {ACTIONS.map((a, i) => (
                        <div key={i} className={styles.tItem}>
                            <div className={styles.tIcon} style={{ background: a.kind === '+' ? 'linear-gradient(135deg,#10b981,#06b6d4)' : 'linear-gradient(135deg,#ef4444,#f59e0b)' }}>{a.kind}</div>
                            <span style={{ fontSize: 13 }}>{a.text}</span>
                            <span className={styles.tDate}>{a.date}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.col}>
                <h4>Прогноз и рекомендованный шаг</h4>

                <div className={styles.resultCard}>
                    <div className={styles.resultHeader}>
                        <span className={styles.resultTitle}>Выход sequence-модели</span>
                        <span className={styles.resultMeta}>GRU · t = now + 14d</span>
                    </div>

                    <div className={styles.bigCircle}>
                        <svg viewBox="0 0 200 200" width="180" height="180">
                            <circle cx="100" cy="100" r="84" fill="none" stroke="#eef0ff" strokeWidth="16" />
                            <circle
                                cx="100" cy="100" r="84"
                                fill="none"
                                stroke="url(#cgrad)"
                                strokeWidth="16"
                                strokeDasharray={`${(risk / 100) * 2 * Math.PI * 84} ${2 * Math.PI * 84}`}
                                strokeLinecap="round"
                                transform="rotate(-90 100 100)"
                            />
                            <defs>
                                <linearGradient id="cgrad" x1="0" x2="1" y1="0" y2="1">
                                    <stop offset="0%" stopColor="#ef4444" />
                                    <stop offset="100%" stopColor="#f59e0b" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <div className={styles.bigCircleValue}>
                            <span className={styles.bigVal}>{risk}%</span>
                            <span className={styles.bigSub}>риск отсева</span>
                        </div>
                    </div>

                    <div className={styles.scoreList} style={{ marginTop: 18 }}>
                        <div className={styles.scoreRow}>
                            <span className={styles.scoreLabel}>Готовность к заявке</span>
                            <div className={styles.scoreTrack}><div className={styles.scoreFill} style={{ width: `${readiness}%` }} /></div>
                            <span className={styles.scoreValue}>{readiness}%</span>
                        </div>
                        <div className={styles.scoreRow}>
                            <span className={styles.scoreLabel}>Активность 7д</span>
                            <div className={styles.scoreTrack}><div className={styles.scoreFill} style={{ width: '42%' }} /></div>
                            <span className={styles.scoreValue}>42%</span>
                        </div>
                        <div className={styles.scoreRow}>
                            <span className={styles.scoreLabel}>Прирост успеха<br/>после доработки</span>
                            <div className={styles.scoreTrack}><div className={styles.scoreFill} style={{ width: '18%', background: 'linear-gradient(90deg,#10b981,#06b6d4)' }} /></div>
                            <span className={styles.scoreValue} style={{ color: '#047857' }}>+18%</span>
                        </div>
                    </div>
                </div>

                <div className={styles.info}>
                    <span>🎯</span>
                    <span>
                        <b>Следующий лучший шаг:</b> пройти короткий тест по SQL (15 мин).
                        Это уменьшит риск отсева на 18% и увеличит готовность профиля до 76%.
                        Модель — GRU над последовательностью действий пользователя.
                    </span>
                </div>
            </div>
        </div>
    );
}

export default Curator;
