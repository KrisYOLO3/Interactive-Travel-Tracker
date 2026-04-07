import styles from '../AddPlaceForm/AddPlaceForm.module.css'
import Button from '../../components/Button'
import CustomInput from '../../components/CustomInput'
import Loading from '../../components/Loader/Loading'
import { useNavigate } from 'react-router'
import ButtonNavigate from '../../components/ButtonNavigate'
import usePlaceContext from '../../hooks/usePlaceContext'
import {type Place, type FormData} from '../../types/types'




export default function AddPlaceForm() {

  const placeContext = usePlaceContext()

  const navigate = useNavigate()

  if (!placeContext.location) return ;
  if (placeContext.loading) return <Loading />;

  const city = placeContext.formData?.city
  const country_code = placeContext.formData?.country_code?.toUpperCase()
  const notes = placeContext.formData?.notes
  const country = placeContext.formData?.country
  const date = placeContext.formData?.date

  const handleInput = 
    (key: keyof FormData)=>
    (e:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> )=>{
    placeContext.setFormData((prev)=> ({...prev, [key]: e.target.value}))
  }

  const handleAddNewPlace = 
  (e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    if (!city) return
    const id = crypto.randomUUID()
    const date = new Date().toISOString();
    const newPlace:Place = {id, city, notes, country, country_code, date }
    placeContext.setPlaceForm((prev)=> [...prev, newPlace])
    placeContext.setLocation(null)
    placeContext.setFormData(({   // сбросить форму, но не null
    city: '',
    country: '',
    country_code: '',
    notes: '',
    date: '',
  }))
    navigate('../cities')
  }

    
  return (
    <>
      {placeContext.loading && <Loading /> }
      <form className={styles.addPlaceForm} onSubmit={handleAddNewPlace}>
        <div className={styles.addPlaceFormInput }>
            <label htmlFor='city'>City name</label>
            <div className={styles.inputWrapper }>
              <CustomInput value ={city ?? ''} onChange = {handleInput('city')} id = 'city' type = 'text' className = {styles.formInp} placeholder='Enter city'/>
              {country_code && <span className={styles.countryBadge}>{country_code}</span>}
            </div>
        </div>
         <div className={styles.addPlaceFormInput}>
            <label htmlFor = 'date'>When do you go to {city}</label>
            <CustomInput  id='date' type='date' className = {styles.formInp} value={date} onChange ={handleInput('date')}/>
        </div>
         <div className={styles.addPlaceFormInput}>
            <label>Notes about your trip to {city}</label>
            <textarea className = {styles.formInp} value = {notes ?? ''} onChange = {handleInput('notes')}></textarea>
        </div>
         <div className = {styles.btnsAddPlaceForm}>
          <Button type='submit' className={`${styles.addBtn} btn `}>ADD</Button>
          <ButtonNavigate to = '..' className={`${styles.btnBack} btn`}>BACK</ButtonNavigate>
        </div>
      </form> 
    </>  
  )
}


