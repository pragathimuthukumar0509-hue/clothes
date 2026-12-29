import React from 'react'
import Side from './Side';
import './Kids.css';

import yk from '../assets/yk.jpg';
import zip from '../assets/zip.jpg';
import kuch from '../assets/kuch.jpg';
import est from '../assets/est.jpg';
import gola from '../assets/gola.jpg';
import warm from '../assets/warm.jpg';
import varsity from '../assets/varsity.jpg';
import wars from '../assets/wars.jpg';
import parkas from '../assets/parkas.jpg';
import toddles from '../assets/toddles.jpg';
import oversized from '../assets/oversized.jpg';
import jogger from '../assets/jogger.jpg';
import denimkids from '../assets/denimkids.jpg';
import kidsjean from '../assets/kidsjean.jpg';
import baggy from '../assets/baggy.jpg';
import kidwhite from '../assets/kidwhite.jpg';
import croptops from '../assets/croptops.jpg';
import blue from '../assets/blue.jpg';
import kidlehnga from '../assets/kidlehnga.jpg';
import shortskids from '../assets/shortskids.jpg';
import whiteshorts from '../assets/whiteshorts.jpg';

import Slice,{addtocart,removefromcart} from './Slice';
import { useDispatch, useSelector } from 'react-redux';
const Kids = () => {
  const select=useSelector((state)=>state.cart.honey);
  const dispatch=useDispatch()
  const addcart=(mass)=>{
    dispatch(addtocart(mass))
  }
  const deletecart=(mass)=>{
    dispatch(removefromcart(mass.id))
  }
    const pass=[
        {id:41,image:yk,title:"Boys Full Sleeve Round Neck Printed Sweatshirt",price:777,off:"30% offer"},
        {id:42,image:zip,title:"Boys Full Sleeve Zipper Sweatshirt",price:1017,off:"30% offer"},
        {id:43,image:kuch,title:"Boys Full Sleeve Hooded Sweatshirt",price:1287,off:"30% offer"},
        {id:44,image:est,title:"Boys Full Sleeve Hooded Sweatshirt",price: 1257,off:"30% offer"},
        {id:45,image:gola,title:"Boys Round Neck Regular Sweater",price:1137,off:"30% offer"},
        {id:46,image:warm,title:"Boys Full Sleeve Jacket",price:1662,off:"30% offer"},
        {id:47,image:varsity,title:"Boys Full Sleeve Printed Varsity Jacket",price:1977,off:"30% offer"},
        {id:48,image:wars,title:"Boys Full Sleeve Hooded Neck Jacket",price:2157,off:"30% offer"},
        {id:49,image:parkas,title:"Boys Full Sleeve Hooded Neck Jacket ",price:1917,off:"30% offer"},
        {id:50,image:toddles,title:"Boys Round Neck Pullover",price:650,off:"30% offer"},
        {id:51,image:oversized,title:"Boys Over sized T-shirts",price:830,off:"30% offer"},
        {id:52,image:jogger,title:"Boys Jogger sets",price:1287,off:"30% offer"},
        {id:53,image:denimkids,title:"Boys Denim full set",price: 1547,off:"30% offer"},
        {id:54,image:kidsjean,title:"Girls Jeans and Tops",price:1482,off:"30% offer"},
        {id:55,image:baggy,title:"Girls Baggy pants",price:830,off:"30% offer"},
        {id:56,image:kidwhite,title:"Girls Casual outfits",price:1547,off:"30% offer"},
        {id:57,image:croptops,title:"Girls Crop Tops",price:662,off:"30% offer"},
        {id:58,image:blue,title:"Boys Summer Outfit",price:1017,off:"30% offer"},
        {id:59,image:kidlehnga,title:"Girls lehenga Fullset",price:1662,off:"30% offer"},
        {id:60,image:shortskids,title:"Boys Shorts and T-shirts",price:1137,off:"30% offer"},
        {id:61,image:whiteshorts,title:"Boys Casual Outfit",price:1017,off:"30% offer"},
                     
    ]
  return (
    <div className="shop-layout">
    <Side />

    <div className='stone'>
    {pass.map((mass)=>(
     <div className="card one" key={mass.id}>
    <img src={mass.image} className="card-img-top three" alt="image"/>
    <div className="card-body nine">
      <h5 className="card-title eleven">{mass.title}</h5>
      <p className="card-text fifty">₹ {mass.price}</p>
      <p className="card-text two"><small className="six">{mass.off}</small></p><br></br>
      {select.find((power)=>power.id===mass.id)?(
      <button onClick={()=>deletecart(mass)} className='ton'>Remove from cart</button>):(
        <button onClick={()=>addcart(mass)} className='ton'>Add to cart</button>
      )
}
    </div>
  </div>
    ))};
      </div>




      
    </div>
  )
};

export default Kids
