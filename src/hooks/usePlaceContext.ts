import PlaceContext from '../context/PlaceContext'
import { useContext } from 'react'

export default function usePlaceContext(){
    const placeContext = useContext(PlaceContext)
    if (placeContext  === undefined){
        throw new Error('usePlaceContextt must be used with PlaceContext')
    }
    return placeContext
}