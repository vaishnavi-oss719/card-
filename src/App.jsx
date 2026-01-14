import  { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import CartModal from "./components/CartModal";
import "./App.css";

const App = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [wishlist, setWishlist] = useState([]);


  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  const addToCart = (product) => {
    if (cart.find(item => item.id === product.id)) {
      alert("Item already added to the cart");
    } else {
      setCart([...cart, product]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };



  return (
    <div>
      <Navbar cartCount={cart.length} openModal={() => setIsModalOpen(true)} />
     
      <div className="products-container">
        {products.map(product => (
          <ProductCard key={product.id} product={product} addToCart={addToCart}   />
        ))}
      </div>

      {isModalOpen && (
        <CartModal 
          cart={cart} 
          closeModal={() => setIsModalOpen(false)} 
          removeFromCart={removeFromCart} 
        />
      )}
    </div>
   
  );
};

export default App;
