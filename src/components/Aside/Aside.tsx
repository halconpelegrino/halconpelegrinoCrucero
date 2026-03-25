import { MapPin } from 'lucide-react';
import styles from './Aside.module.css';

interface AsideProps {
    title: string;
    items: { text: string; category: string }[];
}

export const Aside = ({ title, items }: AsideProps) => {
    return (
        <aside className={styles.sidebar}>
            <h3 className={styles.title}>{title}</h3>
            <ul className={styles.list}>
                {items.map((item, index) => (
                    <li key={index} className={styles.item}>
                        <MapPin size={16} className={styles.icon} />
                        <span>{item.text}</span>
                    </li>
                ))}
            </ul>
        </aside>
    );
};
