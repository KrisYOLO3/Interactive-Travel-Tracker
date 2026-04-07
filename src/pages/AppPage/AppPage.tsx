import styles from '../AppPage/AppPage.module.css'
import SideBar from '../../components/SideBar/SideBar'
import Map from '../../components/Map/Map'
import reverseGeocoding from '../../api/geocoding'
import { useState, useEffect } from 'react'
import { type Location, type FormData, type Place} from '../../types/types'
import {useNavigate} from 'react-router'
import PlaceContext from '../../context/PlaceContext'
import UserLogout from '../../components/UserLogout/UserLogout'



export default function AppPage() {

  const [location, setLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    city: '',
    country: '',
    country_code: '',
    notes: '',  
    date: '',
  })


  const [placeForm, setPlaceForm] = useState<Place[]>([])
  console.log(location)

  const navigate = useNavigate();


  const handleSetLocation = (coords:Location)=>{
    setLocation(coords)
    navigate('new')
  }

 
  useEffect(()=>{

    if (!location) return;

    const controller = new AbortController();
    const {signal} = controller;

    async function getCoords(location: Location ){
      try{
        setLoading(true)
        const data = await reverseGeocoding(location, signal);
        if (!data) return;
        console.log(data)

        const city = data.address.city ?? data.address.town ?? data.address.village ?? '';
        const country_code = data?.address.country_code ?? '';
        const country = data?.address?.country;
        const date = new Date();
        const month = String(date.getMonth()+1).padStart(2, '0')
        const day = String(date.getDate()).padStart(2, '0')
        const localDate = `${date.getFullYear()}-${month}-${day}`
    

        setFormData((prev)=>({
          ...prev, 
          city,
          country,
          country_code,
          notes: prev?.notes ?? '',  
          date: localDate,
        }))
      }
      catch(e:unknown){
        if (e instanceof DOMException && e.name === "AbortError"){
          console.log("Request aborted");
        } else {
        console.log("Error reverse geocoding", e);
      }
        console.log('Reverse geocoding', e)
      } 
      finally {
      setLoading(false); // загрузка закончена
    }
  }
  getCoords(location)

  return ()=>{
      controller.abort()
  }
  }, [location])

 
  return (
    <PlaceContext.Provider value = {{location, setLocation, formData, setFormData, loading, setLoading, placeForm, setPlaceForm }}>
      <div className = {styles.appPage}>
        <SideBar />
        <Map clickOnMap = {handleSetLocation}/> 
        <UserLogout/>
      </div>
    </PlaceContext.Provider>
    
  )
}

{/* <Map clickOnMap = {handleSetLocation}/> - callback  функция 
  спускаем ее в MapEvents*/}

  // <div className = {styles.appPage}>
  //       <SideBar location={location}  setLocation={ setLocation} formData={formData} loading={loading} setFormData={setFormData} placeForm={placeForm} setPlaceForm={setPlaceForm}/>
  //       <Map clickOnMap = {handleSetLocation}/> 
  //   </div>