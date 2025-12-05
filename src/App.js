import React , {useState} from "react";
import './App.css';
import { Route, Routes } from "react-router-dom";
import Cart from './pages/Cart';
import ProductCard from "./pages/ProductCard";
import Navbar from './components/Navbar'
import Home from "./pages/Home";
function App() {
           const [cart, setCart] = useState([]);

          
           const addToCart = (product)=>{
             const exist = cart.find(item=> item.id===product.id )
               if(exist){
                setCart(cart.map((item)=> item.id===product.id?{...item,qty : item.qty + 1} :item));
               }else{
                setCart([...cart, {...product, qty :1}])
               }
           };

           const increment = (id)=>{
            setCart(cart.map(item=>item.id===id?{ ...item, qty : item.qty +1}: item));
           }

           const decrement = (id) => {
          setCart(
         cart
         .map(item =>
        item.id === id ? { ...item, qty: item.qty - 1 } : item
           )
      .filter(item => item.qty > 0)
        );
        };


                            
  return (
    <>
         <Navbar/>
         <div>
           <Routes>
           <Route path="/" element={<Home/>}></Route>

          <Route path="/products" element={<ProductCard cartCheck = {addToCart} />} />
         

          <Route path="/cart" element={<Cart cart = {cart} increment = {increment}  decrement = {decrement}/>}/>
          
         </Routes>
         </div>
        
   


    </>


   
  );
}

export default App;
