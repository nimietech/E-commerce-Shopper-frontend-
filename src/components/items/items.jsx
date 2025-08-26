import React from 'react'
import './items.css'
import { Link } from 'react-router-dom'

// THIS IS WHERE YOU CREATED YOUR PROPS
const Items = (props) => {
  return (
    // Created a prop that we can be using for all product items. This is for how all product should be displayed ONLY.
    <div className='items'>
        <Link to={`/product/${props.id}`}><img src={props.image} alt="" />
        </Link>
        <div className='items-info'>
          <p>{props.name}</p>

          <div className='items-price'>
          <div className='new-price'>
              ${props.new_price}
          </div>

          <div className='old-price'>
              ${props.old_price}
          </div>
          </div>
        </div>

    </div>
  )
}

export default Items