import styles from '../AppLayout/AppLayout.module.css'
import {Outlet} from 'react-router-dom'

export default function AppLayout() {
  return (
    <div className = {styles.appLayout}>
      <Outlet />
    </div>
  )
}
