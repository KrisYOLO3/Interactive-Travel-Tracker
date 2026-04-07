import style from './Homepage.module.css'
import ButtonNavigate from '../../components/ButtonNavigate'

export default function Homepage() {


  return (
    <div className={style.homepage}> 
      <div className={style.homepageСontent}>
        <div className={style.homepageСontentWrapper}>
          <h1>You travel the world. <br/> Twe World keeps track of your <br/>adventures.</h1>
          <p>A worldmap that tracks your footsteps into every city you can think of. 
              Never forget <br/> your wonderful experiences, and show your friends how you 
              have wondered the world.
          </p>
          <ButtonNavigate className={`btn ${style.btnTrack}`} 
                  to = 'app/login'>
            START TRACKING NOW
          </ButtonNavigate>
        </div> 
      </div>
    </div>   
  )
}
