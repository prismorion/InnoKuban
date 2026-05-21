import { useState } from 'react';
import styles from './modules.module.css';

const POOL = [
    { id: 1, name: 'Михаил К.', role: 'Backend, Python',          init: 'МК', color: 'linear-gradient(135deg,#6366f1,#8b5cf6)', skills: ['Backend','Python','SQL'], base: 0.84 },
    { id: 2, name: 'Дарья В.',  role: 'UI / Дизайн',              init: 'ДВ', color: 'linear-gradient(135deg,#ec4899,#f97316)', skills: ['UI','Figma','UX research'], base: 0.81 },
    { id: 3, name: 'Павел Л.',  role: 'Презентации, маркетинг',   init: 'ПЛ', color: 'linear-gradient(135deg,#10b981,#06b6d4)', skills: ['Маркетинг','Pitch','Контент'], base: 0.78 },
    { id: 4, name: 'Анна С.',   role: 'ML / Data Science',        init: 'АС', color: 'linear-gradient(135deg,#f59e0b,#ef4444)', skills: ['ML','Python','Math'], base: 0.74 },
    { id: 5, name: 'Олег Т.',   role: 'Frontend, React',          init: 'ОТ', color: 'linear-gradient(135deg,#3b82f6,#06b6d4)', skills: ['Frontend','React'], base: 0.71 },
    { id: 6, name: 'Юлия М.',   role: 'Product manager',          init: 'ЮМ', color: 'linear-gradient(135deg,#8b5cf6,#ec4899)', skills: ['PM','Аналитика'], base: 0.68 },
];

const TASKS = ['Хакатон 24ч', 'Стажировка в команде 3 мес', 'Долгосрочный продукт'];

function Matching() {
    const [task, setTask] = useState('Хакатон 24ч');
    const [diversity, setDiversity] = useState(70);

    const meSkills = ['Аналитика','SQL','Презентации'];

    const ranked = POOL.map((p) => {
        const overlap = p.skills.filter((s) => meSkills.includes(s)).length;
        const complement = p.skills.length - overlap;
        const score = Math.min(0.98, p.base + (complement * diversity / 600) - (overlap * 0.04));
        return { ...p, score };
    }).sort((a, b) => b.score - a.score);

    const team = ranked.slice(0, 3);

    return (
        <div className={styles.layout}>
            <div className={styles.col}>
                <h4>Найти совместимых партнёров</h4>

                <div className={styles.formGroup}>
                    <span className={styles.label}>Тип задачи</span>
                    <div className={styles.chips}>
                        {TASKS.map((t) => (
                            <button key={t} className={`${styles.chip} ${task === t ? styles.chipActive : ''}`} onClick={() => setTask(t)}>{t}</button>
                        ))}
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <span className={styles.label}>Ваши сильные стороны</span>
                    <div className={styles.chips}>
                        {meSkills.map((s) => <span key={s} className={`${styles.chip} ${styles.chipActive}`}>{s}</span>)}
                    </div>
                </div>

                <div className={styles.sliderGroup}>
                    <span className={styles.sliderLabel}>Diversity penalty</span>
                    <input type="range" min="0" max="100" value={diversity} onChange={(e) => setDiversity(+e.target.value)} className={styles.slider} />
                    <span className={styles.sliderValue}>{diversity}</span>
                </div>

                <div className={styles.info}>
                    <span>🕸️</span>
                    <span>
                        <b>Siamese / Graph NN</b>: модель оценивает не «похожесть», а баланс команды.
                        Чем сильнее навыки участника <i>дополняют</i> ваши, тем выше score совместимости.
                    </span>
                </div>
            </div>

            <div className={styles.col}>
                <h4>Совместимые участники</h4>
                <div className={styles.matchGrid}>
                    {ranked.slice(0, 4).map((p) => (
                        <div key={p.id} className={styles.partner}>
                            <div className={styles.partnerAv} style={{ background: p.color }}>{p.init}</div>
                            <div className={styles.partnerName}>{p.name}</div>
                            <div className={styles.partnerRole}>{p.role}</div>
                            <span className={styles.partnerScore}>{Math.round(p.score * 100)}% совм.</span>
                        </div>
                    ))}
                </div>

                <div className={styles.teamBox}>
                    <h5>Рекомендованная команда под задачу «{task}»</h5>
                    <div className={styles.teamMembers}>
                        <div className={styles.teamAv} style={{ background: 'linear-gradient(135deg,#a78bfa,#5eead4)' }}>АК</div>
                        {team.map((p) => (
                            <div key={p.id} className={styles.teamAv} style={{ background: p.color }}>{p.init}</div>
                        ))}
                    </div>
                    <div className={styles.teamRoles}>
                        <span className={styles.teamRole}>Аналитика (вы)</span>
                        {team.map((p) => <span key={p.id} className={styles.teamRole}>{p.role}</span>)}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Matching;
