import React from 'react'
import './popular.css'
import data_product from '../images/data'
import Items from '../items/items'

const Popular = () => {
  return (
    <div className='popular'>
      <div className='popular-header'>
        <h1>POPULAR IN WOMEN</h1>
        <hr/>
      </div>

        <div className="popular-items">
            {data_product.map((item, i) => {
                // I BELIEVE WE ARE USING THE ITEMS COMPONENT BECUASE OF THE CSS STYLING AND THE STRUCTURE OF THE ITEMS. ALSO THE I IS FOR INDEX(STARTING POINT)
                return <Items key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price = {item.old_price}/>
            })}
        </div>
    </div>
  )
}

export default Popular
