import { useMapEvents } from 'react-leaflet';
import {type Location} from '../types/types'

type MapProps = {
  clickOnMap : (coords : Location) => void
}

export default function MapEvents({clickOnMap}  : MapProps) {
    useMapEvents({
        click: (e)=>{
            const {lat, lng} = e.latlng; 
            console.log(lat, lng) //  получаем значение ключа
             if (clickOnMap){
                clickOnMap({lat, lng})
            }            
        },
        }
    )
   return null;
}


//  MapEvents  просто вызывает  переданную функцию clickOnMap
// clickOnMap({ lat: 48, lng: 2 });