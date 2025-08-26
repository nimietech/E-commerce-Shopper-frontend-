import React from 'react'
import Header from '../components/header/header'
import Popular from '../components/popular/popular'
import Offer from '../components/offers/offer'
import NewCollection from '../components/newCollection/newCollection'
import Newsletter from '../components/newsletter/newsletter'

const Shop = () => {
  return (
    <div>
        <Header/>
        <Popular/>
        <Offer/>
        <NewCollection/>
        <Newsletter/>
    </div>
  )
}

export default Shop