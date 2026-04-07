import {useContext} from 'react'
import  ThemeContext  from '../context/ThemeContext'

export default function useThemeContext(){
    const theme = useContext(ThemeContext)
    if ( theme === undefined){
        throw new Error('useThemeContext must be used with ThemeContext')
    }
    return theme
}