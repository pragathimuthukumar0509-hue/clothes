import React from 'react'
import './Footwear.css';
import Wear from './Wear';

import run from '../assets/run.jpg';
import peta from '../assets/peta.jpg';
import flip from '../assets/flip.jpg';
import style from '../assets/style.jpg';
import slip from '../assets/slip.jpg';
import sand from '../assets/sand.jpg';
import non from '../assets/non.jpg';
import herren from '../assets/herren.jpg';
import formal from '../assets/formal.jpg';
import loaf from '../assets/loaf.jpg';
import buy from '../assets/buy.jpg';
import flop from '../assets/flop.jpg';
import clog from '../assets/clog.jpg';
import crocs from '../assets/crocs.jpg';
import slider from '../assets/slider.jpg';
import flipflops from '../assets/flipflops.jpg';
import urban from  '../assets/urban.jpg';
import Resonate from '../assets/Resonate.jpg';
import flow from '../assets/flow.jpg';
import comfy from '../assets/comfy.jpg';
import text from '../assets/text.jpg';

import Slice,{addtocart,removefromcart} from './Slice';
import { useDispatch, useSelector } from 'react-redux';

const Footwear = () => {
  const select=useSelector((state)=>state.cart.honey);
  const dispatch=useDispatch();
  const addcart=(mass)=>{
    dispatch(addtocart(mass))
  }
  const deletecart=(mass)=>{
    dispatch(removefromcart(mass.id))
  }
    const pass=[
        {id:1,image:run,title:"Men Sports Shoes",price:1499,off:"40% offer"},
        {id:2,image:peta,title:"Women Sports Shoes",price:1499,off:"40% offer"},
        {id:3,image:flip,title:"Men Flip-Flops",price:479,off:"20% offer"},
        {id:4,image:style,title:" Men Slip-on Walking Sports Shoes",price:1479,off:"40% offer"},
        {id:5,image:slip,title:"Men Comfort Sandals",price: 1039,off:"20% offer"},
        {id:6,image:sand,title:"Mens Comfort Sandals",price: 1169,off:"10% offer"},
        {id:7,image:non,title:"Mens Flip Flops ",price:449,off:"10% offer"},
        {id:8,image:herren,title:"Men's Glide In Sports Shoes",price:1280,off:"40% offer"},
        {id:9,image:formal,title:"Mens Formal Shoes",price:1709,off:"20% offer"},
        {id:10,image:loaf,title:"Mens Casual Loafers ",price:1359,off:"20% offer"},
        {id:11,image:buy,title:"Mens Flip Flops",price:765,off:"20% offer"},
        {id:12,image:flop,title:"Mens Flip Flops",price:765,off:"20% offer"},
        {id:13,image:clog,title:"Womens Clogs",price:675,off:"20% offer"},
        {id:14,image:crocs,title:"Mens Crocs",price:3456,off:"20% offer"},
        {id:15,image:slider,title:"Women Sliders",price:539,off:"10% offer"},
        {id:16,image:flipflops,title:" Mens Flip Flops",price:539,off:"10% offer"},
        {id:17,image:urban,title:"Mens Urbanstar Sneakers",price: 1600,off:"40% offer"},
        {id:18,image:Resonate,title:"Mens Resonate Sports Shoes",price:1199,off:"40% offer"},
        {id:19,image:flow,title:"Mens Energex Sports Shoes",price:999,off:"40% offer"},
        {id:20,image:comfy,title:"Mens Comfystep Slip-On Shoes",price: 1000,off:"40% offer"},  
         {id:21,image:text,title:"Mens Textured Flip-Flops",price:479,off:"40% offer"},                  
    ]
  return (
   <div className="footwear-layout">

    <Wear />

    <div className="footwear-products">
    {pass.map((mass)=>(
   <div className="card shell" key={mass.id}>
    <img src={mass.image} className="card-img-top hello" alt="image"/>
    <div className="card-body win">
      <h5 className="card-title titu">{mass.title}</h5>
      <p className="card-text roy">₹ {mass.price}</p>
      <p className="card-text yuvan"><small className="out">{mass.off}</small></p><br></br>
      {select.find((power)=>power.id===mass.id)?(
        <button onClick={()=>deletecart(mass)} className='ton'>Remove from cart</button>
      ):(
      <button onClick={()=>addcart(mass)} className='ton'>Add to Cart</button>)
}
    </div>
  </div>
    ))}
    </div>




      
    </div>
  )
}

export default Footwear
