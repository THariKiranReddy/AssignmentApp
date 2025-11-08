import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styles from '../component/Checkout.module.css';
const Checkout = () => {
  const navigate = useNavigate();
   const location = useLocation();
   const cart = location.state?.cart || [];
   const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const [formData, setFormData] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const timestamp = new Date().toLocaleString(); // or new Date().toISOString()
    navigate("/receipt", {
    state: {
     name: formData.name,
     email: formData.email,
     total,
     timestamp,
  },
});
  };

  return (
    <form onSubmit={handleSubmit} >
        <div className={styles.fm}>
         <div>
          <h2>Checkout Form</h2>
        </div>

        <div>
            <label>Name: </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        </div>
      <div>
        <label>Email: </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>
      <button type="submit">Submit</button>
        </div>
    </form>
  );
};

export default Checkout;
