import React from 'react'
import './Fresh.css';

import Side from './Side';
import ajio from '../assets/ajio.jpg';
import black from '../assets/black.jpg';
import woman from '../assets/woman.jpg';
import track from '../assets/track.jpg';
import sweatshirts from '../assets/sweatshirts.jpg';
import shurg from '../assets/shurg.jpg';
import pull from '../assets/pull.jpg';
import blueshirts from '../assets/blueshirts.jpg';
import blackjacket from '../assets/blackjacket.jpg';
import button from '../assets/button.jpg';
import car from '../assets/car.jpg';
import chic from '../assets/chic.jpg';
import puff from '../assets/puff.jpg';
import massimo from '../assets/massimo.jpg';
import kim from '../assets/kim.jpg';
import honey from '../assets/honey.jpg';
import hoodies from '../assets/hoodies.jpg';
import perimum from '../assets/perimum.jpg';
import pink from '../assets/pink.jpg';
import het from '../assets/het.jpg';

import Slice,{addtocart,removefromcart} from './Slice';
import { useDispatch, useSelector } from 'react-redux';

const Fresh = () => {
  const select=useSelector((state)=>state.cart.honey);
  const dispatch=useDispatch();
  const addcart=(small)=>{
    dispatch(addtocart(small))
  }
  const deletecart=(small)=>{
    dispatch(removefromcart(small.id))
  }
    const pass=[
        {id:80,image:ajio,title:"Mens Round Nick Sweater",price:1756,off:"20% offer"},
        {id:22,image:black,title:"Mens Formal Shirts",price:2476,off:"20% offer"},
        {id:23,image:woman,title:"Women Causal",price:1756,off:"20% offer"},
        {id:24,image:track,title:"Women Track Pants",price:1563,off:"20% offer"},
        {id:25,image:sweatshirts,title:"Mens Round nick sweater",price:1234,off:"20% offer"},
        {id:26,image:shurg,title:"Women Long Shurg",price:1873,off:"20% offer"},
        {id:27,image:pull,title:"Women Pullover T-shirtd",price:879,off:"20% offer"},
        {id:28,image:blueshirts,title:"Women Zip Pullover",price:1673,off:"20% offer"},
        {id:29,image:blackjacket,title:"Women Full Sleeve Hoodies",price:1458,off:"20% offer"},
        {id:30,image:button,title:"Mens Black Pullover",price:999,off:"20% offer"},
        {id:31,image:car,title:"Mens Full Sleeve Jacket",price:1200,off:"20% offer"},
        {id:32,image:chic,title:"Women Full Sleeve Court",price:1986,off:"20% offer"},
        {id:33,image:puff,title:"Mens Puffed Full Sleeve Jacket",price:892,off:"20% offer"},
        {id:34,image:massimo,title:"Mens Formal Shirts",price:1256,off:"20% offer"},
        {id:35,image:kim,title:"Mens Full Sleeve Jacket",price:1783,off:"20% offer"},
        {id:36,image:honey,title:"Mens Full Sleeve Jacket",price:2341,off:"20% offer"},
        {id:37,image:hoodies,title:"Mens Hoodies",price:1493,off:"20% offer"},
        {id:38,image:perimum,title:"Mens Permium White T-shirts",price:845,off:"20% offer"},
        {id:39,image:pink,title:"Mens Full Sleeve Hoodies",price:1253,off:"20% offer"},
        {id:40,image:het,title:"Mens Black Jacket",price:1387,off:"20% offer"},                   
    ]
  return (
    <div className="fresh-layout">

    <Side />

    <div className="fresh-products">
    {pass.map((small)=>(
     <div className="card drink" key={small.id}>
    <img src={small.image} className="card-img-top night" alt="image"/>
    <div className="card-body day">
      <h5 className="card-title mon">{small.title}</h5>
      <p className="card-text tue">₹ {small.price}</p>
      <p className="card-text wed"><small className="QWE">{small.off}</small></p><br></br>
      {select.find((power)=>power.id===small.id)?
      (<button onClick={()=>deletecart(small)} className='ton'>Remove from cart</button>):(
      <button onClick={()=>addcart(small)} className='ton'>Add to Cart</button>)
}
    </div>
  </div>
    ))}
      </div>




      
    </div>
  )
}

export default Fresh
