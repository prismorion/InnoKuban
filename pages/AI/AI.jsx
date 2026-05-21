import { useState } from 'react';
import NavBar from '../components/ui/NavBar';
import Footer from '../components/ui/Footer';
import styles from './AI.module.css';

import Profiler from './modules/Profiler';
import Recommendations from './modules/Recommendations';
import Matching from './modules/Matching';
import Curator from './modules/Curator';

const modules = [
    {
        id: 'profiler',
        title: 'AI-Профориентатор',
        subtitle: 'Feed-forward classifier · 30+ карьерных треков',
        description: 'Превращает анкету в числовой вектор профиля и выдаёт вероятности по карьерным трекам.',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2 L15 8 L21 9 L17 14 L18 21 L12 18 L6 21 L7 14 L3 9 L9 8 Z"/>
            </svg>
        ),
    },
    {
        id: 'recommendations',
        title: 'AI-Рекомендации',
        subtitle: 'Two-tower neural network · ранжирование стажировок',
        description: 'Кодирует профиль и стажировку в векторы и считает их близость в общем embedding-пространстве.',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="8" height="18" rx="2"/><rect x="14" y="3" width="8" height="18" rx="2"/><line x1="10" y1="12" x2="14" y2="12"/>
            </svg>
        ),
    },
    {
        id: 'matching',
        title: 'AI-Мэтчинг участников',
        subtitle: 'Siamese / Graph neural network · совместимость',
        description: 'Ищет не похожих, а совместимых: команда, где навыки дополняют друг друга.',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M9 6h6M9 18h6M6 9v6M18 9v6M9 9l6 6M15 9l-6 6"/>
            </svg>
        ),
    },
    {
        id: 'curator',
        title: 'AI-Куратор',
        subtitle: 'Sequence model (RNN/GRU) · прогноз поведения',
        description: 'Анализирует последовательность действий и предсказывает риск отсева и лучший следующий шаг.',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>
            </svg>
        ),
    },
];

function AI() {
    const [active, setActive] = useState('profiler');

    const renderModule = () => {
        switch (active) {
            case 'profiler': return <Profiler />;
            case 'recommendations': return <Recommendations />;
            case 'matching': return <Matching />;
            case 'curator': return <Curator />;
            default: return null;
        }
    };

    const current = modules.find((m) => m.id === active);

    return (
        <>
            <NavBar />
            <main className={styles.main}>
                <section className={styles.header}>
                    <div className={styles.container}>
                        <span className={styles.tag}>
                            <span className={styles.tagDot} />
                            AI-инструменты ИнноКубань · все модели локальные демо
                        </span>
                        <h1 className={styles.title}>
                            Четыре нейросети, которые <span className={styles.gradient}>работают на тебя</span>
                        </h1>
                        <p className={styles.lead}>
                            Это не «чат с ИИ» — это конкретные ML-ядра под капотом платформы.
                            Классификатор, two-tower ранжировщик, siamese-сеть совместимости и temporal модель куратора.
                        </p>
                    </div>
                </section>

                <section className={`${styles.container} ${styles.tabsSection}`}>
                    <div className={styles.tabs}>
                        {modules.map((m) => (
                            <button
                                key={m.id}
                                className={`${styles.tab} ${active === m.id ? styles.tabActive : ''}`}
                                onClick={() => setActive(m.id)}
                            >
                                <span className={styles.tabIcon}>{m.icon}</span>
                                <span className={styles.tabBody}>
                                    <span className={styles.tabTitle}>{m.title}</span>
                                    <span className={styles.tabSub}>{m.subtitle}</span>
                                </span>
                            </button>
                        ))}
                    </div>

                    <div className={styles.moduleHeader}>
                        <div>
                            <div className={styles.crumbs}>AI / {current.title}</div>
                            <h2 className={styles.moduleTitle}>{current.title}</h2>
                            <p className={styles.moduleSub}>{current.description}</p>
                        </div>
                        <div className={styles.stubBadge}>
                            <span className={styles.stubDot} />
                            Demo · модель не подключена к бэкенду
                        </div>
                    </div>

                    <div className={styles.module}>{renderModule()}</div>
                </section>
            </main>
            <Footer />
        </>
    );
}

export default AI;
