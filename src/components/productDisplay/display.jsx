import React from 'react'
import './display.css'
import star_icon from '../images/star_icon.png'
import star_dull_icon from '../images/star_dull_icon.png'

const Display = (props) => {
    // Give the props a variable
    const {product} = props;

  return (
    <div className='display'>
        <div className='display-left'>
            <div className='display-img-list'>
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
            </div>
            <div>
                <img className='display-main-img' src={product.image} alt=""/>
            </div>
        </div> 

        <div className='display-right'>
            <h1>{product.name}</h1>
            <div className='display-right-star'>
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_dull_icon} alt="" />
            </div>  
            <p>(122)</p>

            <div className='display-right-prices'>
                <div className='old-price'>
                    ${product.old_price}
                </div>

                <div className='new-price'>
                    ${product.new_price}
                </div>
            </div>

            <div className='display-right-description'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto velit, quas cum sequi saepe illo, dolorem eius cumque facilis odit veritatis ipsam obcaecati vitae labore natus suscipit, dignissimos ullam debitis.
            </div>

            <div className='display-right-sizes'>
                <h1>Select Size</h1>
                <div className='size-list'>
                    <div>S</div>
                    <div>M</div>
                    <div>L</div>
                    <div>XL</div>
                    <div>XXL</div>
                </div>
                <button>ADD TO CART</button>
                <p className='display-right-category'>Category: <span>Women, Crop-top, T-shirt</span></p>
                <p className='display-right-category'>Tags: <span>Modern, Latest</span></p>
            </div>
        </div>

       
    </div>
  )
}

export default Display
