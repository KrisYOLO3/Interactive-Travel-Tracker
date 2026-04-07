import styles from '../Map/Map.module.css'
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer } from 'react-leaflet'
import MapEvents from '../MapEvents';
import {type Location}  from '../../types/types'
import UserLogout from '../UserLogout/UserLogout'
import useThemeContext from '../../hooks/useThemeContext'


type MapProps = {
  clickOnMap : (coords : Location) => void
}


export default function Map({clickOnMap} : MapProps) {

  const center: Location ={
    lat: 48.8566,
    lng: 2.3522,
  }

  const {theme} = useThemeContext()
  const tileUrl = theme === 'light'
    ? 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
    : 'https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png'

  const zoom = 5

  return (
    <div className={styles.map}>
      <MapContainer center={center} zoom={zoom} style={{ height: '100vh' }}>
        <TileLayer url={tileUrl}/>
        <MapEvents clickOnMap={clickOnMap}/>
      </MapContainer>
      <UserLogout />
    </div>
  )
}
