import style from './Products.module.css'
import products from '../../images/products.png'

export default function Products() {
  return (
    <div className= {style.products}>
      <div className={style.pricingImg}>
          <img src={products}/>
      </div>
      <div className={style.pricingContent}>
        <h2>About Worldwide</h2>
        <p>
          Ut at ante quam. Phasellus luctus quis felis id ornare. Aliquam pharetra velit nec urna efficitur consequat. Sed dictum in arcu tempor lacinia. Nulla imperdiet pharetra sem sit amet venenatis. Suspendisse pellentesque auctor est in tristique. Vestibulum efficitur mollis vestibulum. Etiam aliquet consectetur libero, vitae pulvinar quam sagittis aliquam. Maecenas vel placerat dolor. Aenean eu lectus nec magna finibus lobortis quis non neque.
        </p>
        <p>
          Fusce a nibh bibendum, tempor nisl nec, ultricies ligula. Praesent facilisis nisi eu dictum maximus. Morbi at justo viverra, molestie nulla vitae, mollis risus. Mauris ut lorem at mi hendrerit accumsan. Praesent pellentesque sem ac leo pretium, quis rutrum enim volutpat.
        </p>
      </div>
    </div>
  )
}
