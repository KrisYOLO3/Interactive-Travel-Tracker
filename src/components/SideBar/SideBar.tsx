import styles from '../SideBar/SideBar.module.css'
import HeaderLogo from '../Header/HeaderLogo'
import {NavLink, Outlet} from 'react-router-dom'
import usePlaceContext from '../../hooks/usePlaceContext'
import ToggleTheme from '../../components/Header/ToggleTheme'

export default function SideBar() {

  const placeContext = usePlaceContext()


  return (
    <div className={styles.sidebar}>
      <div className={styles.sidebarContent}>
        <HeaderLogo />
          <nav className = {styles.sidebarFilter}>
            <NavLink  className={({isActive})=>`${styles.filterBtn} btn ${isActive ? styles.activeBtn : ''} `} to= 'cities' >CITIES</NavLink >
            <NavLink className={({isActive})=>`${styles.filterBtn} btn ${isActive ? styles.activeBtn : ''} `} to= 'countries' >COUNTRIES</NavLink >
          </nav>
          <ToggleTheme className={styles.toggleBtnSidebar}/>
          {!placeContext.placeForm.length && !placeContext.location && <p>Add your first city by clicking on a city on the map</p>}
        <Outlet />
      </div>    
    </div>
  )
}

 // 
  // const [searchParams, setSearchParams] = useSearchParams()

  // const updateSearchParams = (key:string, value: string | null) : void=>{
  //   setSearchParams(prev=>{
  //     const params = new URLSearchParams(prev)   //создаём копию query-параметров через встроенный URLSearchParams, чтобы безопасно их модифицировать.
  //     if (value===null){
  //       params.delete(key)
  //     }else{
  //       params.set(key, value)
  //     }
  //     return params;
  //   })
  // // }

  