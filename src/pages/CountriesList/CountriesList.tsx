import styles from '../../pages/CountriesList/CountriesList.module.css'
import usePlaceContext  from '../../hooks/usePlaceContext'

export default function CountriesList() {

  const placeContext = usePlaceContext()

  return (
    <ul className={styles.countriesList}>
      {placeContext.placeForm.map((cityItem)=>
        <li key={cityItem.id} className={styles.countriesListItem}>
          {cityItem.country_code}
          <span>{cityItem.country}</span>
        </li>)}
    </ul>
  )
}
