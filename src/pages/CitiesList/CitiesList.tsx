import styles from '../CitiesList/CitiesList.module.css'
import CitiesListItem from './CitiesListItem'
import usePlaceContext from '../../hooks/usePlaceContext'

export default function CitiesList() {

  const placeContext =  usePlaceContext()

  const handleDeleteCityItem = (id:string)=>{
    placeContext.setPlaceForm(prev=> prev.filter((itemCity)=> itemCity.id !== id ))
  }

  return (
    <ul className={styles.citiesList}>
      {placeContext.placeForm?.map((cityItem)=>
        <CitiesListItem key={cityItem.id} cityItem={cityItem} onDeleteCityItem = {handleDeleteCityItem }/>)}
    </ul>
  )
}
