import { Link } from 'react-router-dom'
import styles from '../Header/Header.module.css'
import logo from '../../images/logo.png'

export default function HeaderLogo() {

  return (  
    <Link className = {styles.logoLink} to = '/' >
        <div className = {styles.logoImg}>
            <img src={logo} alt="WorldWise logo"/>
        </div>
        <span>WorldWise</span>
    </Link>
    
  )
}
