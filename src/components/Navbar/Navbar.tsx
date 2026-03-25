import { Ship, Globe, Anchor } from 'lucide-react';
import styles from './Navbar.module.css';

// 1. Mapeo de iconos: Relacionamos un nombre con un componente de Lucide
const IconMap = {
  ship: <Ship size={20} />,
  globe: <Globe size={20} />,
  anchor: <Anchor size={20} />
};

// 2. Interface: Definimos qué datos necesita recibir el Navbar
interface NavbarProps {
  title: string;
  // Definimos que 'items' es un array de objetos con una estructura fija
  items: { 
    label: string; 
    href: string; 
    iconName: 'ship' | 'globe' | 'anchor' 
  }[];
}

// 3. El Componente: Recibe las propiedades (props)
export const Navbar = ({ title, items }: NavbarProps) => {
  return (
    <nav className={styles.navbar}>
      {/* Sección del Logo/Marca */}
      <div className={styles.brand}>
        <Anchor size={28} color="#00d4ff" />
        <span>{title}</span>
      </div>

      {/* Lista de Navegación Dinámica */}
      <ul className={styles.menu}>
        {items.map((item, index) => (
          <li key={index}>
            <a href={item.href} className={styles.link}>
              {/* Renderizamos el icono usando nuestro mapa */}
              {IconMap[item.iconName]}
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};