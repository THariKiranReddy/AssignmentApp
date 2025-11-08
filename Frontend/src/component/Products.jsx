import React, { useState } from 'react'
import styles from '../component/Product.module.css'
import Cart from './Cart'
import { useNavigate } from "react-router-dom";

const Products = ({data}) => {
   const [cartUpdated, setCartUpdated] = useState(false);
    const navigate = useNavigate();
    const handleCartUpdate = () => {
    setCartUpdated((prev) => !prev); // toggles to trigger useEffect
  };

    //Getting data from Data Base.
    const handleAdd = async (item) => {
         const cartItem = {
    title: item.title,
    price: item.price,
    quantity: 1 
  };

    try {
      const res = await fetch("http://localhost:5000/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cartItem)
      });
      const data = await res.json();
      console.log(data.message);
      alert("Added to cart!");
      handleCartUpdate(); 
    } catch (error) {
      console.error("Error adding item:", error);
    }
  };
  return (
    <div>
      <h1 className={styles.head}>Products</h1>
       <div className={styles.layout}>
        {/* showing Data in DOM. */}
    <div className={styles.product}>
        {data.map((item,id)=>{
            return <div key={id} className={styles.items}>
              <h3>{item.title}</h3>
              <p>INR :{item.price}</p>
              <button onClick={()=>handleAdd(item)}>Add to Cart</button>
            </div>
        })}
    </div>
    <div>
      <Cart refreshTrigger={cartUpdated} />
      <div>
      <button className={styles.checkout} onClick={() => navigate("/checkout")}>
        <h3>Checkout</h3>
      </button>

    </div>

    </div>
    </div>
      
    </div>

  )
}

export default Products