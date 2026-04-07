import {createContext} from 'react'
import {type PlacesContextType } from '../types/types'

const PlaceContext = createContext<PlacesContextType | undefined>(undefined)
export default PlaceContext