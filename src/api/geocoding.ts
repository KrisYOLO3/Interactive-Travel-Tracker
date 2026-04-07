import { type NominatiumResponse} from '../types/types'
import fetchData from '../api/http'
import {type Location} from '../types/types'

async function reverseGeocoding(location : Location, signal: AbortSignal) : Promise<NominatiumResponse | null>{
    const lat = location?.lat
    const lng = location?.lng

    const URL = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
     const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(URL)}`;

    try{
        const response = await fetchData<NominatiumResponse>(proxyUrl, signal )
        return response
    }
    catch(e: unknown){
        if (e instanceof Error) {
                console.log(e.message); 
            }}
    return null
}

export default reverseGeocoding