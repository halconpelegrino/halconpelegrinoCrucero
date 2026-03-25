import { Navbar } from './components/Navbar/Navbar';
import { Aside } from './components/Aside/Aside';

import './App.css'

// 1. Definir los datos que alimentarán al Navbar
//  Usamos "as const" para que TypeScript sepa que estos textos no cambiarán
const navLinks = [
  { label: 'Inicio', href: '#', iconName: 'anchor' as const },
  { label: 'Puerto Montevideo', href: '#montevideo', iconName: 'ship' as const },
  { label: 'Destinos Mundo', href: '#destinos', iconName: 'globe' as const }

];

const asideDestinos = [
  { text: 'Brasil (Cruceros)', category: 'world' },
  { text: 'Argentina (Patagonia)', category: 'world' },
  { text: 'Antártida (Expedición)', category: 'world'  },
  { text: 'Terminal Buquebus', category: 'world' }

];

function App() {
  

  return (
    <>
      <Navbar title="Montevideo Marítimo" items={navLinks} />
      {/** Contenedor principal con Flexbox para alinear Aside y Main */}
      <div style={{display: 'flex' }} >
      <Aside title="Explorar Destinos" items={asideDestinos} />

      <main style={{ flex: 1, padding: '2rem' }} >
      <h1>Centro Estratégico de Cruceros</h1>
      <p>Bienvenido al hub portuario más importante de la región.</p>
      {/** Aquí irán tus Cards de destinos más adelante */}
     </main>
     </div>
    </>
  );
}

export default App
