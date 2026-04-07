import styles from '../CitiesListItemDetails/CitiesListItemDetails.module.css'
import {useParams} from 'react-router-dom'
import {dateFormatterWithWeekday} from '../../utils/date'
import ButtonNavigate from '../../components/ButtonNavigate'
import usePlaceContext from '../../hooks/usePlaceContext'

export default function CitiesListItemDetails() {


    const {id} = useParams()
    const placeContext = usePlaceContext()
    const citiItem = placeContext.placeForm?.find((item)=> item.id === id)

    if (!citiItem) return 
    const date = dateFormatterWithWeekday(citiItem?.date )

    return (
        <div className={styles.citiesListItemDetails}>
            <p className={styles.city}>city name</p>
            <p className={styles.countryWrapper}>
                <span className={styles.countryCode}>{citiItem?.country_code}</span>
                <span className={styles.cityName}>{citiItem?.city}</span>
            </p>
            <p className={styles.wentTo}>{`You went to ${citiItem?.city} on`}</p>
            <p className={styles.date}>{date}</p>
            <ButtonNavigate className={`btn ${styles.cityDetailsBtnBack}`} to='../cities'>Back</ButtonNavigate>
        </div>
    )
    }
