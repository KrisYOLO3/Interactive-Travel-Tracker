import styles from '../UserLogout/UserLogout.module.css'
import ButtonNavigate from '../ButtonNavigate'

export default function UserLogout() {
  return (
    <div className={styles.userLogout}>
        <p>Welcome</p>
        <ButtonNavigate className={`btn ${styles.btnNavigate}`} to={'/'}>Logout</ButtonNavigate>   
    </div>
  )
}
