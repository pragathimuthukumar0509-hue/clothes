import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { calculatetotal,removefromcart,updatequantity } from './Slice'
import './Cart.css'

const Cart = () => {
    const {honey,totalamount}=useSelector((state)=>state.cart)
    const dispatch=useDispatch();
    useEffect(()=>{
      dispatch(calculatetotal());
    },[honey,dispatch]);
  return (
    <div className='pich'>

    
    <div className='dell'>
         
{honey.map((mass) => (
<div className="card theni" key={mass.id}>
<img src={mass.image} className="card-img-top leg hari" alt="image" />
<div className="card-body hand">
<h5 className="card-title mouth">{mass.title}</h5>
 <p className="card-text eye">₹ {mass.price}</p>
 <p className="card-text thump"><small className="text-muted ear">{mass.off}</small></p><br></br>
 <div className='cul'>
     <button onClick={()=>dispatch(updatequantity({id:mass.id,value:-1}))}>- Less</button>
     <button onClick={()=>dispatch(updatequantity({id:mass.id,value:1}))}>+ Add</button>
     <p>₹{mass.price*mass.quantity}</p>
     <button onClick={()=>dispatch(removefromcart(mass.id))}>Remove</button>
     </div>
 </div>
</div>
  ))}
    </div>
     
   <p className="cart-total">Total: ₹{totalamount}</p>

    </div>


      
   
  )
}

export default Cart
