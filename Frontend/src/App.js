import React, { useEffect, useState } from 'react'
import Products from './component/Products'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Checkout from "./component/Checkout";
import Receipt from "./component/Receipt";

const App = () => {
  const [data,setData] = useState([]);
  const productsGet = async()=>{
    try{
       let res = await fetch("https://fakestoreapi.com/products");
    let data = await res.json();
    console.log(data);
    setData(data);
    }
    catch(error){
      console.log(error);
    }
  }

  useEffect(()=>{
    productsGet();
  },[]);
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Products data={data} />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/receipt" element={<Receipt />} />
      </Routes>
    </Router>
  )
}

export default App




// import React, { useEffect, useState } from "react";
// import Products from "./component/Products";
// import Checkout from "./component/Checkout";
// import Receipt from "./component/Receipt";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// const App = () => {
//   const [data, setData] = useState([]);

//   const productsGet = async () => {
//     try {
//       let res = await fetch("https://fakestoreapi.com/products");
//       let data = await res.json();
//       console.log(data);
//       setData(data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     productsGet();
//   }, []);

//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Products data={data} />} />
//         <Route path="/checkout" element={<Checkout />} />
//         <Route path="/receipt" element={<Receipt />} />
//       </Routes>
//     </Router>
//   );
// };

// export default App;
