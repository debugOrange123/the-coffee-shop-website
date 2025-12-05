import React, { useState } from 'react'
import milkcoffee from '../assets/milkcoffee.png';
import icedcoffee from '../assets/icedcoffee.png';
import { useNavigate } from "react-router-dom";

import blackcoffee from '../assets/blackcoffee.png'
import coldbrew from '../assets/coldbrew.png'



const ProductCard = ({ cartCheck }) => {



  const [products] = useState([{ id: 1, name: "milkcoffee", price: 200, img: milkcoffee },
  { id: 2, name: "icedcoffee", price: 200, img: icedcoffee },
    { id: 3, name: "coldbrew", price: 250, img: coldbrew },
    { id: 4, name: "blackcoffee", price: 150, img: blackcoffee },
      ]);


  const navigate = useNavigate();





  return (
    <>


      <div className="App">
        <h1>Coffee shop</h1>
        <div className='main-wrapper'>
          {products.map(product => (<div className='inner-card' key={product.id}><div className='img-wrapper'> <img src={product.img} alt={product.name} width={120} /></div><p> {product.name} – ₹{product.price}</p>
            <button onClick={() => {
              cartCheck(product);
              navigate('/cart');

            }}>Add to Cart</button>
          </div>))}

        </div>



      </div>

    </>
  )
}

export default ProductCard
