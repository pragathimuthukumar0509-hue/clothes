import React from 'react'
import './Side.css';

const Side = () => {
  return (
   <div className="filter">
      <div className='har'>
      
   <div className="shop-layout">

  <div className="filter">
    <h2 className='ais'>Filters</h2>
    <hr />

    <h5 className='gory'>Category</h5>

    {["Apparel & Accessories", "Bomber Jackets", "Cardigans",
      "Clothing", "Coats & Jackets", "Hoodies",
      "Jackets", "Joggers", "Outfit Sets", "Puffer Jackets"
    ].map((item, index) => (
      <label className="check-item" key={index}>
        <input type="checkbox" />
        {item}
      </label>
    ))}

    <p className="show-more">＋ Show more</p>

    <hr />

    <h5 className='theater'>Price</h5>

    <div className="price">
      <input type="number" placeholder="₹ 0" />
      <span>to</span>
      <input type="number" placeholder="₹ 4,796" />
    </div>

    <p className="highest">The highest price is ₹ 4,796.00</p>

    <hr />

    <h5 className='es'>Size</h5>

    {["S", "M", "L", "XL", "XXL"].map((item, index) => (
      <label className="check-item" key={index}>
        <input type="checkbox" />
        {item}
      </label>
    ))}

  </div>

  <div className="products">
    {/* Your product cards here */}
  </div>

</div>


<div>


    
</div>



    </div>
    </div>
  )
}

export default Side
