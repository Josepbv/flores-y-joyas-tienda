import styles from './Pie.module.css';

function Pie() {
  const anio = new Date().getFullYear();

  return (
    <footer className={styles.pie}>
      <p>© {anio} Flores y Joyas · Tienda de demostración, proyecto de portfolio</p>
    </footer>
  );
}

export default Pie;