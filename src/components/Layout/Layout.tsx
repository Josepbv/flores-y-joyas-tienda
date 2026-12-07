import { Outlet } from 'react-router-dom';
import Cabecera from '../Cabecera/Cabecera';
import Pie from '../Pie/Pie';
import styles from './Layout.module.css';

function Layout() {
  return (
    <div className={styles.layout}>
      <Cabecera />
      <main className={styles.contenido}>
        <Outlet />
      </main>
      <Pie />
    </div>
  );
}

export default Layout;