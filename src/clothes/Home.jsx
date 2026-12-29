import React from 'react'
import './Home.css';
import red from '../assets/red.jpg';
import royal from '../assets/royal.jpg';
import images from '../assets/images.jpg';
import { CiDeliveryTruck } from "react-icons/ci";
import { IoCashOutline } from "react-icons/io5";
import { TbExchangeFilled } from "react-icons/tb";
import woman from '../assets/woman.jpg';
import shoegirl from '../assets/shoegirl.jpg';
import shoeboy from '../assets/shoeboy.jpg';
import shoegroup from '../assets/shoegroup.jpg';
import massimo from '../assets/massimo.jpg';
import loafers from '../assets/loafers.jpg';
import jacket from '../assets/jacket.jpg';
import mensports from '../assets/mensports.jpg';
import womanjacket from '../assets/womanjacket.jpg';
import sweater from '../assets/sweater.jpg';
import white from '../assets/white.jpg';
import round from '../assets/round.jpg';
import clogs from '../assets/clogs.jpg';
import half from '../assets/half.jpg';

import { motion } from "framer-motion";

import Nav from './Nav';
import Trend from './Trend';
const Home = () => {
  const fresh=[
    {id:1,image:jacket,title:"Men Short Style Full Sleeve Jacket",price:"₹2,876.00"},
    {id:2,image:mensports,title:"Mens Sports Shoes",price:"₹ 1,619.00"},
     {id:3,image:womanjacket,title:"Women Short Style Long Length Jacket",price:"₹ 4,476.00"},
     {id:4,image:sweater,title:"Boys Full Sleeve Regular Sweater",price:"₹ 1,227.00"},
     {id:5,image:white,title:"Mens sports Shoe",price:"₹1,999.00"},
     {id:6,image:round,title:"Mens Round nick Sweater",price:"₹ 1,365.oo"},
     {id:7,image:clogs,title:"Mens clogs",price:"₹ 639.00"},
     {id:8,image:half,title:"Men Half Sleeve Cotton Smart Fit Casual T-shirt",price:"₹ 940.00"}   
  ]
  return (
    <div>


<div className="brand-name">
    <motion.h1
        whileHover={{ scale: 1.12 }}
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
    >
        N I V A
    </motion.h1>

    <p>FASHION HOUSE</p>
    <h6>PREMIUM • MODERN • ELEGANT</h6>
</div>





      <div className='hit'>

  <div id="carouselExampleControls" className="carousel slide tiger" data-bs-ride="carousel">
  <div className="carousel-inner time">
    <div className="carousel-item active travel">
      <img src={red} className="d-block w-100 passion" alt="image"/>
    </div>
    <div className="carousel-item verify">
      <img src={royal} className="d-block w-100 couple" alt="image"/>
    </div>
    <div className="carousel-item miki">
      <img src={images} className="d-block w-100 massimo" alt="image"/>
    </div>
  </div>
  <button className="carousel-control-prev thara" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
    <span className="carousel-control-prev-icon animal" aria-hidden="true"></span>
    <span className="visually-hidden thunder">Previous</span>
  </button>
  <button className="carousel-control-next fry" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
    <span className="carousel-control-next-icon fish" aria-hidden="true"></span>
    <span className="visually-hidden extra">Next</span>
  </button>
</div>

<div className="delivery">
   <p className='above'><CiDeliveryTruck />Free Shipping on all orders above ₹699</p>
  <p className='cash'><IoCashOutline />COD Available</p>
 <p className='easy'><TbExchangeFilled />Easy return and Exchange</p>
</div>
</div>

<div>
    <h1 className='size'>SHOP BY CATEGORY</h1>

    <div className="category-layout">

        {/* WOMEN IMAGE - LEFT */}
        <div className='out'>
            <div className="card bg-dark text-dark black">
                <img src={woman} className="card-img woman" alt="IMAGE" style={{width:"600px",height:"800px"}}/>
                <div className="card-img-overlay layer">
                    <h5 className="card-title third">WOMEN</h5>
                </div>
            </div>
        </div>

        {/* SHOE CAROUSEL - RIGHT */}
        <div className="shoe-carousel">

            <div id="carouselExampleCaptions" className="carousel slide letter" data-bs-ride="carousel">
                <div className="carousel-indicators paper">
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true ink" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
                </div>

                <div className="carousel-inner loter">
                    <div className="carousel-item active flower">
                        <img src={shoeboy} className="d-block w-100 rose" alt="image"/>
                        <div className="carousel-caption d-none d-md-block green">
                            <h5>MEN SHOE</h5>
                            <p>Walk a mile in them.</p>
                        </div>
                    </div>

                    <div className="carousel-item rest">
                        <img src={shoegirl} className="d-block w-100 nyakaa" alt="image"/>
                        <div className="carousel-caption d-none d-md-block thick">
                            <h5>WOMEN SHOE</h5>
                            <p>One shoe changes everything.</p>
                        </div>
                    </div>

                    <div className="carousel-item love">
                        <img src={shoegroup} className="d-block w-100 sky" alt="image"/>
                        <div className="carousel-caption d-none d-md-block night">
                            <h5>CASUAL SHOE</h5>
                            <p>Fashion starts from the ground up.</p>
                        </div>
                    </div>
                </div>

                <button className="carousel-control-prev hi" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon hey" aria-hidden="true"></span>
                    <span className="visually-hidden hate">Previous</span>
                </button>

                <button className="carousel-control-next die" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                    <span className="carousel-control-next-icon smile" aria-hidden="true"></span>
                    <span className="visually-hidden while">Next</span>
                </button>
            </div>

        </div>

    </div>
</div>
<div className="image-section">
<div>

  <div className="card bg-dark text-white god">
  <img src={loafers} className="card-img loaf" alt="image" style={{width:"500px",height:"370px"}}/>
  <div className="card-img-overlay thick">
    
  </div>
</div>

<div className="card bg-dark text-white henna">
  <img src={massimo} className="card-img wine" alt="image" style={{width:"300px",height:"370px"}}/>
  <div className="card-img-overlay wallets">
    <h5 className="card-title shirts">SHIRTS</h5>
  </div>
</div>
</div>
</div>


<div>

  <h1 className='frh'>FRESH ARRIVALS</h1>

  <div className='arri'>
  {fresh.map((tall)=>(
 <div className="col val" key={tall.id}>
    <div className="card honey">
      <img src={tall.image} className="card-img-top clogs" alt="image"/>
      <div className="card-body square">
        <h5 className="card-title reat">{tall.title}</h5>
        <p className="card-text holly">{tall.price}</p>
      </div>
    </div>
  </div>
  ))}
  </div>



</div>

<Nav/>
<Trend/>
</div>    
  )
}

export default Home
