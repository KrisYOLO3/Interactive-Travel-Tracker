import styles from '../../components/Header/Header.module.css'
import HeaderLogo from './HeaderLogo'
import HeaderNav from './HeaderNav'
import ToggleTheme from './ToggleTheme'

export default function Header() {

  return (
    <header className = {styles.header}>
       <HeaderLogo />
        <div className = {styles.headerMenu}>
            <HeaderNav />
            <ToggleTheme className={styles.toggleBtn}/>
        </div>
    </header>
  )
}
