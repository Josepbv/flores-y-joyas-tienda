import { Link, NavLink } from 'react-router-dom';
import styles from './Cabecera.module.css';

function Cabecera() {
  return (
    <header className={styles.cabecera}>
      <Link to="/" className={styles.logo}>Flores y Joyas</Link>
      <nav aria-label="Principal">
        <ul className={styles.menu}>
          <li>
            <NavLink to="/" end className={({ isActive }) => (isActive ? styles.activo : undefined)}>
              Catálogo
            </NavLink>
          </li>
          <li>
            <NavLink to="/carrito" className={({ isActive }) => (isActive ? styles.activo : undefined)}>
              Carrito
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Cabecera;