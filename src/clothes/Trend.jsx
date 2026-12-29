import React from 'react';
import para from '../assets/para.jpg';
import sandal from '../assets/sandal.jpg';
import cau from '../assets/cau.jpg';
import het from '../assets/het.jpg';
import ink from '../assets/ink.jpg';
import mees from '../assets/mees.jpg';
import side from '../assets/side.jpg';
import air from '../assets/air.jpg';

import './Trend.css';

const Trend = () => {
    const now=[
        {id:1,image:para,title:"Trending",off:"65% Offer"},
        {id:2,image:sandal,title:"Trending",off:"10% offer"},
        {id:3,image:cau,title:"Trending",off:"20% offer"},
        {id:4,image:het,title:"trending",off:"30% offer"},
        {id:5,image:ink,title:"Trending",off:"10% offer"},
        {id:6,image:mees,title:"trending",off:"20% offer"},
        {id:7,image:side,title:"Trending",off:"10% offer"},
        {id:8,image:air,title:"Trending",off:"20% offer"}
    ]
  return (
    <div>
        <div className='they'>
      <h1>Trending Now</h1>
</div>

    <div className='aura'>
{now.map((kalli)=>(
<div className="card bg-dark text-white air" key={kalli.id}>
  <img src={kalli.image} className="card-img mees" alt="image"/>
  <div className="card-img-overlay het">
    <h5 className="card-title sandal">{kalli.title}</h5>
    <p className="card-text thatha">{kalli.off}</p>
  </div>
</div>
))};
</div>




    </div>
  )
}

export default Trend
