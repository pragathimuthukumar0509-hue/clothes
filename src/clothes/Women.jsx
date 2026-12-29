import React from 'react'
import Side from './Side';
import './Women.css';

import track from '../assets/track.jpg';
import blackjacket from '../assets/blackjacket.jpg';
import opensweater from '../assets/opensweater.jpg';
import myntra from '../assets/myntra.jpg';
import short from '../assets/short.jpg';
import winter from '../assets/winter.jpg';
import chic from '../assets/chic.jpg';
import aut from '../assets/aut.jpg';
import glass from '../assets/glass.jpg';
import com from '../assets/com.jpg';
import save from '../assets/save.jpg';
import tpo from '../assets/tpo.jpg';
import blueshirts from '../assets/blueshirts.jpg';
import pull from '../assets/pull.jpg';
import colorfull from '../assets/colorfull.jpg';
import shurg from '../assets/shurg.jpg';
import denim from '../assets/denim.jpg';
import cardign from '../assets/cardign.jpg';
import lengha from '../assets/lengha.jpg';
import vnick from '../assets/vnick.jpg';

import Slice, { addtocart,removefromcart } from './Slice';
import { useDispatch, useSelector } from 'react-redux';


const Women = () => {
  const select=useSelector((state)=>state.cart.honey);
  const dispatch=useDispatch()
  const addcart=(mass)=>{
    dispatch(addtocart(mass))
  }
  const deletecart=(mass)=>{
    dispatch(removefromcart(mass.id))
  }

    const pass=[
        {id:81,image:track,title:"Women Regular Track Pant",price:1361,off:"50% offer"},
        {id:82,image:blackjacket,title:"Women Full Zip Regular Sweatshirt",price:1257,off:"50% offer"},
        {id:83,image:opensweater,title:"Women Full Sleeve Front Open Regular Fit Sweater",price:1917,off:"50% offer"},
        {id:84,image:myntra,title:"Women High Neck Full Sleeve Reversible Jacket",price:2147,off:"50% offer"},
        {id:85,image:short,title:"Women Short Style Full Sleeve Hooded Jacket",price:2072,off:"50% offer"},
        {id:86,image:winter,title:" Women Short Style Full Sleeve Hooded Jacket",price:2197,off:"50% offer"},
        {id:87,image:chic,title:"Women Full Sleeve Collared Neck Coat",price: 2122,off:"50% offer"},
        {id:88,image:aut,title:"Women Sleeveless Hooded Jacket",price:1522,off:"50% offer"},
        {id:89,image:glass,title:"Women Full Sleeve Hooded Sweatshirt",price:1107,off:"50% offer"},
        {id:90,image:com,title:"Women Short Style Hooded Bomber Jacket",price:2971,off:"50% offer"},
        {id:91,image:save,title:"Women Full Sleeve RoundNeck Pullover",price:1886,off:"50% offer"},
        {id:92,image:tpo,title:"Women Full Sleeve Top",price:970,off:"50% offer"},
        {id:93,image:blueshirts,title:" Women V Neck Sweatshirt",price: 898,off:"50% offer"},
        {id:94,image:pull,title:"Women Sweatshirt",price:1148,off:"50% offer"},
        {id:95,image:colorfull,title:"Women Colorblock Pullover",price:798,off:"50% offer"},
        {id:96,image:shurg,title:"Women Full Sleeve Shrug",price:897,off:"50% offer"},
        {id:97,image:denim,title:"Women Full Sleeve Denim Jacket",price:1730,off:"50% offer"},
        {id:98,image:cardign,title:"Women Full Sleeve Cardigan",price: 1198,off:"50% offer"},
        {id:99,image:lengha,title:"Women Autumn Casual outfit",price:1617,off:"50% offer"},
        {id:100,image:vnick,title:"Women  V Neck Cap Sleeve Blouse ",price:898,off:"50% offer"}
    ]
  return (
    <div className="shop-layout">
  <Side />
  <div className='kala'>
    {pass.map((mass)=>(
    <div className="card thee" key={mass.id}>
    <img src={mass.image} className="card-img-top ramana" alt="image"/>
    <div className="card-body nila">
      <h5 className="card-title nivi">{mass.title}</h5>
      <p className="card-text kani">₹ {mass.price}</p>
      <p className="card-text bala"><small className="sila">{mass.off}</small></p><br></br>

      {select.find((power)=>power.id===mass.id)?(
      <button onClick={()=>deletecart(mass)} className='ton'>Remove from cart</button>):(
        <button onClick={()=>addcart(mass)} className='ton'>add to Cart</button>
      )
}
    </div>
  </div>
    ))}
    </div>






     
    </div>
  )
}

export default Women
