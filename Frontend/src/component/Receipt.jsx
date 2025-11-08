import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styles from'../component/Receipt.module.css';
import { FaSmileBeam } from "react-icons/fa";

const Receipt = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { name,email} = location.state || {};

  if (!name || !email ) {
    // Redirect to checkout if no name found
    navigate("/checkout");
    return null;
  }

  return (
    <div className={styles.name}>
      <h2>Thank you <FaSmileBeam/></h2>
      <h2>{name}</h2>
    </div>
  );
};

export default Receipt;
