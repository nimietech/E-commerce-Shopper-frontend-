import React from 'react'
import './newCollection.css'
import new_collections from '../images/new_collections'
import Items from '../items/items'  //Our props

const NewCollection = () => {
  return (
    <div className='new-collection'>
      <div className='collection-header'>
        <h1>NEW COLLECTIONS</h1>
        <hr/>
      </div>

        <div className="collections">
            {new_collections.map((item, i) => {
                return <Items key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price = {item.old_price}/>
            })}
        </div>
    </div>
  )
}

export default NewCollection