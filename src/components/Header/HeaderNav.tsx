import { NavLink } from 'react-router-dom'
import styles from '../Header/Header.module.css'

export default function HeaderNav() {

  const header = [
    { label: 'PRODUCTS', path: 'products' },
    { label: 'PRICING', path: 'pricing' },
    { label: 'LOG-IN', path: 'login' },
]

  type ActiveLink = {
    isActive: boolean
  }

  const linkStyle = ({isActive} : ActiveLink)=>{
    return{
      color: isActive ? 'green' : '#fff',
      fontWeight: isActive ? 'bold' : 'normal'
    }
  }


  return (
    <nav className={styles.headerNav}>
      <ul className={styles.headerList}>
        {header.map((menuEl)=> 
            <NavLink className = {styles.headerNavlink} 
                    key={menuEl.label} 
                    to = {`/app/${menuEl.path}`}
                    style = {linkStyle}>
                        {menuEl.label}
            </NavLink>)}
      </ul>
    </nav>

  )
}
