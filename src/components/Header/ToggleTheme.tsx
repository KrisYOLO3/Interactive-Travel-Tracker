import useThemeContext from '../../hooks/useThemeContext'
import Button from '../../components/Button'
import styles from '../Header/Header.module.css'
import { MdDarkMode } from "react-icons/md";
import { MdOutlineDarkMode } from "react-icons/md";


type ToggleThemeProps = React.ComponentProps<typeof Button>; //Возьми все пропсы, которые принимает Button, и используй их для ToggleTheme

export default function ToggleTheme({className, ...rest}: ToggleThemeProps) {

const {theme, toggleTheme} = useThemeContext()

  return (
    <Button className={`btn ${styles.toggleBtn} ${className}`} onClick={toggleTheme} {...rest}>
        <span className={`${styles.toggleThumb} ${theme === 'dark' ? styles.darkThumb: ''}`}>
            <span className={styles.toggleIcon}>
              {theme === 'dark' 
                ? (<MdOutlineDarkMode className={styles.modeIcon}/>) 
                : (<MdDarkMode className={styles.modeIcon}/>)}  
            </span>
        </span>       
    </Button>
  )
}

