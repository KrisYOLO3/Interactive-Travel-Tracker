import { createBrowserRouter } from 'react-router-dom'
import Homepage from '../pages/Homepage/Homepage.tsx'
import Pricing from '../pages/Pricing/Pricing.tsx'
import Products from '../pages/Products/Products.tsx'
import Login from '../pages/Login/Login.tsx'
import LandingLayout from '../layouts/LandingLayout/LandingLayout.tsx'
import MainLayout from '../layouts/MainLayout/MainLayout.tsx'
import AppLayout from '../layouts/AppLayout/AppLayout.tsx'
import AppPage from '../pages/AppPage/AppPage.tsx'
import CitiesList from '../pages/CitiesList/CitiesList.tsx'
import CountriesList from '../pages/CountriesList/CountriesList.tsx'
import AddPlaceForm from '../pages/AddPlaceForm/AddPlaceForm.tsx'
import CitiesListItemDetails from '../pages/CitiesListItemDetails/CitiesListItemDetails.tsx'

const router = createBrowserRouter([
    {
        path: '/', 
        element: <LandingLayout/>,
        children: [
            { index: true,
              element: <Homepage/>,
            }
        ]
    },
    {
        path: '/app',
        element: <MainLayout/>,
        children: [
            {path: 'products', element: <Products />},
            {path: 'pricing', element: <Pricing />},
            {path: 'login', element: <Login />},
            // {path: 'app-page', element: <AppPage />},
        ]
    },
     {
        path: '/app-page',
        element: <AppLayout/>,
        children: [
            { 
              element: <AppPage/>, // рендерит SideBar + Map
              children: [
                { index: true, element: <CitiesList /> },
                { path: 'cities', element: <CitiesList /> },
                { path: 'cities/:id', element: <CitiesListItemDetails /> },
                { path: 'countries', element: <CountriesList /> },       
                { path: 'new', element: <AddPlaceForm /> }, 
              ]
            }
        ]
    }  
])

export default router