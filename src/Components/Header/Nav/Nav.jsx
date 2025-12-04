import { Link } from 'react-router-dom'
import styles from './Nav.module.css'

function Nav() {

  return (
    <>
      <nav className={styles.Nav}>
        <ul>
            <Link className={styles.Link} to="/">Главная</Link>
            <li>Про гида</li>
            <li>Программа тура</li>
            <li>Стоимость</li>
            <Link className={styles.Link} to="/about">Блог</Link>
            <li>Контакты</li>
        </ul>
      </nav>
    </>
  )
}

export default Nav