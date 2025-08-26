import React from 'react'
import './breadcrum.css'
import arrow_icon from '../images/breadcrum_arrow.png'

//breadcrums is basically an highlight of each products
const Breadcrum = (props) => {
  // Give the prop a variable
    const {product} = props
    console.log(product)
    
  return (
    <div className='breadcrum'>
        HOME <img src={arrow_icon} alt="" /> SHOP <img src={arrow_icon} alt=""/> {product.category} <img src={arrow_icon} alt=""/> {product.name}
    </div>
  )
}
export default Breadcrum
