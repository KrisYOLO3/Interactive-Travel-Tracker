import Button from "../../components/Button"
import {type Place} from '../../types/types'
import { RiDeleteBin6Line } from "react-icons/ri";
import styles from '../CitiesList/CitiesList.module.css'
import {NavLink} from 'react-router'
import {dateFormatter} from '../../utils/date'


type CityItemProps = {
  cityItem: Place;
  onDeleteCityItem: (id: string) => void;  
}

type handleStyleCityItemProps = {
  isActive: boolean;
}

const handleStyleCityItem = ({isActive}: handleStyleCityItemProps )=>{
  return{
    borderColor: isActive ? '#269739' : 'transparent',
  }
}

export default function CitiesListItem({cityItem, onDeleteCityItem} : CityItemProps) {

  const date = dateFormatter(cityItem.date)

  return (
    <li className={styles.cityItem}>
      <NavLink to={`/app-page/cities/${cityItem.id}`} className={styles.cityLink} style={handleStyleCityItem}>
        <span>{cityItem.country_code}</span>
        {cityItem.city}
        <span>{`(${date})`}</span>
      </NavLink>
      <Button className='btn'><RiDeleteBin6Line className= {styles.btnRemove} onClick={()=>onDeleteCityItem(cityItem.id) }/></Button>
    </li>
  )
}
