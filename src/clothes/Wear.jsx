
import React, { useState } from 'react';
import './Wear.css';

const Wear = () => {

  const [sizeMore, setSizeMore] = useState(false);
  const [colorMore, setColorMore] = useState(false);

  return (
    <div className="wear-filter">

      <h2 className="wear-title">Filters</h2>
      <hr />

      <h5 className="wear-heading">Category <span>⌃</span></h5>

      {["Athletic Shoes", "Sandals", "Shoes", "Slippers", "Sneakers"].map((item, index) => (
        <label className="wear-check" key={index}>
          <input type="checkbox" />
          {item}
        </label>
      ))}

      <hr />

      <h5 className="wear-heading">Price <span>⌃</span></h5>

      <div className="wear-price">
        <input type="number" placeholder="₹ 0" />
        <span>to</span>
        <input type="number" placeholder="₹ 2,520.00" />
      </div>

      <p className="wear-highest">The highest price is ₹ 2,520.00</p>

      <hr />

      <h5 className="wear-heading">Size <span>⌃</span></h5>

      {["4 UK", "5 UK", "6 UK", "7 UK", "8 UK", "9 UK", "10 UK", "11 UK", ".UK 7", "UK 3"]
        .slice(0, sizeMore ? 10 : 8).map((item, index) => (
          <label className="wear-check" key={index}>
            <input type="checkbox" />
            {item}
          </label>
        ))}

      <p className="wear-more" onClick={() => setSizeMore(!sizeMore)}>
        ＋ {sizeMore ? "Show less" : "Show more"}
      </p>

      <hr />

      <h5 className="wear-heading">Color <span>⌃</span></h5>

      {["Airforce Blue/Navy", "Aqua", "Beige", "Beige Grey", "Beige White",
        "Beige/Black", "Beige/Brown", "Beige/L.Tan", "Black", "BLACK",
        "Blue", "Brown", "Grey", "White", "Pink"]
        .slice(0, colorMore ? 15 : 10).map((item, index) => (
          <label className="wear-check" key={index}>
            <input type="checkbox" />
            {item}
          </label>
        ))}

      <p className="wear-more" onClick={() => setColorMore(!colorMore)}>
        ＋ {colorMore ? "Show less" : "Show more"}
      </p>

    </div>
  )
}

export default Wear;
