import React from 'react';
import './header.css';
import hand_icon from "../images/hand_icon.png"
import arrow_icon from "../images/arrow.png"
import hero_img from "../images/hero_image.png"

const Header = () => {
  return (
    <div className='header'>
      <div className='left'>
        <h2>NEW ARRIVALS ONLY</h2>

        <div>
          <div className='hand-icon'>
            <p>new</p>
            <img src={hand_icon} alt="" />
          </div>

          <p>collections</p>
          <p>for everyone</p>
        </div>

        <div className='latest-btn'>
          <div>Latest Collection</div>
          <img src={arrow_icon} alt="" />
        </div>
      </div>

      <div className='right'>
        <img src={hero_img} alt="" />
      </div>
    </div>
  )
}

export default Header