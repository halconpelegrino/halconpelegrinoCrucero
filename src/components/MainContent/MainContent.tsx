// src/components/MainContent/MainContent.tsx
import styles from './Main.module.css';
import type { Destination } from '../../types/tourist';

interface MainContentProps {
    destinations: Destination[];
}

export const MainContent = ({ destinations }: MainContentProps) => {
    return (
        <main className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.mainTitle}>Explora el Orizonte</h1>
                <p className={styles.subtitle}>Cruceros exclusivos por Sudámerica y el Mundo</p>
            </header>
            <div className={styles.grid}>
                {destinations.map((dest) => (
                 <article key={dest.id} className={styles.card}>
                    <div className={styles.imageWrapper}>
                        <img src={dest.imageUrl} alt={dest.name} className={styles.image} />
                        <span className={styles.regionTag}>{dest.region}</span>
                    </div>

                    <div className={styles.content}>
                        <h2 className={styles.cardTitle}>{dest.name}</h2>
                        <p className={styles.description}>{dest.description}</p>
                        <button className={styles.button}>Ver Itinerario</button>
                    </div>
                 </article>   
                ))}
            </div>

        </main>
    );
};