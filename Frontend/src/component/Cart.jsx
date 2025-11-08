import React, { useEffect, useState } from "react";
import styles from "../component/Cart.module.css"
import { TiShoppingCart } from "react-icons/ti";

const Cart = ({ refreshTrigger }) => {
   const [cart, setCart] = useState([]);
  // Fetch cart items
  const fetchCart = async () => {
    try{
      const res = await fetch("http://localhost:5000/cart");
    const data = await res.json();
    setCart(data);
    }
    catch(error){
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [ refreshTrigger ]);

  // Increase quantity
  const handleIncrease = async (id) => {
    console.log(id);
    
  try {
    const res = await fetch(`http://localhost:5000/cart/increase/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    console.log("Increase response:", data);

    fetchCart(); 
  } catch (error) {
    console.error("Error increasing quantity:", error);
  }
  };

  // Decrease quantity
  const handleDecrease = async (id) => {
    try {
    const res = await fetch(`http://localhost:5000/cart/decrease/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    console.log("Decrease response:", data);

    fetchCart();
  } catch (error) {
    console.error("Error decreasing quantity:", error);
  }
  };

  // Delete item
  const handleDelete = async (id) => {
  console.log("Deleting item:", id);
  try {
    const res = await fetch(`http://localhost:5000/cart/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();
    console.log("Delete response:", data);

    fetchCart(); // Refresh cart after deletion
  } catch (error) {
    console.error("Error deleting item:", error);
  }
};

  // Calculate total price
  const total = cart.reduce((acc, item) => {
    console.log("Price:", item.price, "Quantity:", item.quantity);
    return acc + item.price * item.quantity;
  },0);

  return (
    <div className={styles.container}>
      <h2><TiShoppingCart /> Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item) => (
          <div
            key={item._id}
             className={styles.cart}
          >
            <p style={{width:"180px"}}><b>{item.title}</b></p>
            <p className={styles.price}>Price: ₹{item.price}</p>
            <div className={styles.btn}> 
              <button onClick={() => handleDecrease(item._id)}>-</button>
              <span style={{ margin: "0 10px" }}>{item.quantity}</span>
              <button onClick={() => handleIncrease(item._id)}>+</button>
               <button onClick={() => handleDelete(item._id)}>Remove</button>
            </div>
          </div>
        ))
      )}

      <h3 className={styles.total}>Total: ₹{total}</h3>
    </div>
  );
};

export default Cart;
