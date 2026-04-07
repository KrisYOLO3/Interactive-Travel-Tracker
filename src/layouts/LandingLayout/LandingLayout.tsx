import Header from '../../components/Header/Header'
import style from './LandingLayout.module.css'
import {Outlet} from 'react-router-dom'


export default function Layout() {

  return (
    <div className={`${style.landinglayout}`}>
      <div className={style.overlay}></div>
      <Header/>
      <main>
        <Outlet/>
      </main>    
    </div>
  )
}
