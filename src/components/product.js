// Product Component

import image1 from "../assets/images/one.jpg"
import image2 from "../assets/images/two.jpg"
import image3 from "../assets/images/three.jpg"

function Product() {
  return (
    <div class="products">
      <div class="box">
        <img src={image1} alt="Designs Club"></img>
        <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p>
      </div>
      <div class="box">
        <img src={image2} alt="villain"></img>
        <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p>
      </div>
      <div class="box">
        <img src={image3} alt="Fog"></img>
        <p>Designer Club-Be Spoke by Perfume Lounge Men's Perfume | Premium Long Lasting Perfume</p>
      </div>
    </div>
  )
}

export default Product