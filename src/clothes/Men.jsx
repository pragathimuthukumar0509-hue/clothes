import React from 'react'
import './Men.css';
import Side from './Side';
import ajio from '../assets/ajio.jpg';
import vshape from '../assets/vshape.jpg';
import perimum from '../assets/perimum.jpg';
import kitty from '../assets/kitty.jpg';
import car from '../assets/car.jpg';
import fit from '../assets/fit.jpg';
import hoodies from '../assets/hoodies.jpg';
import honey from '../assets/honey.jpg';
import puff from '../assets/puff.jpg';
import pink from '../assets/pink.jpg';
import sweatshirts from '../assets/sweatshirts.jpg';
import black from '../assets/black.jpg';
import thunder from '../assets/thunder.jpg';
import kim from '../assets/kim.jpg';
import rubii from '../assets/rubii.jpg';
import button from '../assets/button.jpg';
import horse from '../assets/horse.jpg';
import leg from '../assets/leg.jpg';

import Slice,{addtocart,removefromcart} from './Slice';
import { useDispatch, useSelector } from 'react-redux';
const Men = () => {
  const select=useSelector((state)=>state.cart.honey);
  const dispatch=useDispatch();
  const addcart=(mass)=>{
    dispatch(addtocart(mass))
  }
  const deletecart=(mass)=>{
    dispatch(removefromcart(mass.id))
  }
  const pass=[
    {id:62,image:vshape,title:"Men Full Sleeve V Neck Regular Sweater",price: 2166,off:"30% offer"},
    {id:63,image:perimum,title:"Men Full Sleeve Round Neck Regular Sweater",price:1501,off:"30% offer"},
    {id:64,image:kitty,title:"Men Sleeveless V Neck Regular Sweater",price:1186,off:"30% offer"},
    {id:65,image:car,title:" Men Full Sleeve Regular Fit Puffer Jacket",price:2201,off:"30% offer"},
    {id:66,image:fit,title:"Men Full Sleeve Shirt Collar Regular Fit Shacket",price:3321,off:"30% offer"},
    {id:67,image:hoodies,title:"Men Full Sleeve Hooded Regular Fit Chester Jacket",price:3356,off:"30% offer"},
    {id:68,image:honey,title:"Men Full Sleeve Stand Collar Reversible Jacket",price:3671,off:"30% offer"},
    {id:69,image:puff,title:"Men Full Sleeve High Neck Puffer Jacket",price:1619,off:"30% offer"},
    {id:70,image:pink,title:"Men Full Sleeve Hooded Sweatshirt",price:1034,off:"30% offer"},
    {id:71,image:sweatshirts,title:" Men Round Neck Full Sleeve Sweatshirt",price:8990,off:"30% offer"},
    {id:72,image:black,title:"Mens Causal Blackshirts ",price:1347,off:"30% offer"},
    {id:73,image:thunder,title:"Mens formal whiteshirts",price:1956,off:"30% offer"},
    {id:74,image:kim,title:"Mens Zip Jackets",price:2316,off:"30% offer"},
    {id:75,image:rubii,title:"Mens round Sweaters",price: 4796,off:"30% offer"},
    {id:76,image:button,title:"Mens V shaped nick T-shirts",price:2876,off:"30% offer"},
    {id:77,image:horse,title:"Mens Causal T-shirts",price:4796,off:"30% offer"},
    {id:78,image:leg,title:"Mens formal Whiteshirts",price:4796.00 ,off:"30% offer"},
    {id:79,image:ajio,title:"Men Full Sleeve Round Neck Regular Sweater",price:1361,off:"30% offer"},
  ]
  return (
  <div className="shop-layout">

    <Side />

    <div className='goa'>
      {pass.map((mass) => (
        <div className="card bottle" key={mass.id}>
          <img src={mass.image} className="card-img-top frog" alt="image" />
          <div className="card-body lock">
            <h5 className="card-title ph">{mass.title}</h5>
            <p className="card-text susi">₹ {mass.price}</p>
            <p className="card-text noodles">
              <small className="biriyani">{mass.off}</small>
            </p>
            <br></br>
            {select.find((power)=>power.id===mass.id)?(
            <button onClick={()=>deletecart(mass)} className='ton'>Remove from Cart</button>):(
              <button onClick={()=>addcart(mass)} className='ton'>Add to Cart</button>
            )
            
            
            }
          </div>
        </div>
      ))}
    </div>

  </div>
)
}

export default Men
