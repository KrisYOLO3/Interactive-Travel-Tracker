import './styles/global.css'
import router from './router/router'
import { RouterProvider } from 'react-router-dom';
import ThemeContext from './context/ThemeContext'
import {useState, useEffect } from 'react'
import {type Theme} from './types/types'

function App() {
  const [theme, setTheme] = useState<Theme>('dark')

  const toggleTheme = ()=>{
    setTheme(prev=> prev === 'dark' ? 'light' : 'dark')
  }

  //  синхронизация темы с <body>

  useEffect(()=>{
    const root = document.body
    root.classList.remove('light', 'dark');  // удаляем оба класса одновременно, потому что не знаем, какая тема была до этого (light или dark)
    root.classList.add(theme); // dark / light
  }, [theme])

  return (
    <ThemeContext.Provider value = {{theme, toggleTheme }}>
      <div className={theme}>
        <RouterProvider router={router}/>
      </div>  
    </ThemeContext.Provider>
  )
}

export default App
 

