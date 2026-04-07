import style from './Pricing.module.css'
import city from '../../images/city.png'

export default function Pricing() {
  return (
    <div className={style.pricing}>
      <div className={style.pricingContent}>
        <h2>Simple pricing. <br/>Just $9/month.</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eget ante sagittis, consectetur magna nec, lobortis sapien. Vestibulum ut ligula consectetur, auctor odio vitae, feugiat eros.
        </p>
      </div>
      <div className={style.pricingImg}>
        <img src={city}/>
      </div>
    </div>
  )
}