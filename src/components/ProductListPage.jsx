import React, { useState } from "react";
import products from "../data/Product";

const ProductListPage = () => {
  // Cart ke items ko store karne ke liye state banayi gayi hai
  const [cartItems, setCartItems] = useState([]);

  // Sidebar (cart) open ya close hai usko track karne ke liye state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Add to Cart ka function - ek product ko cart me add karta hai
  const addToCart = (product) => {
    // Agar product already cart me hai, toh dobara mat add karo
    const isAlreadyInCart = cartItems.some((item) => item.id === product.id);
  
    if (!isAlreadyInCart) {
      setCartItems((prev) => [...prev, product]);
    }
  };  

  return (
    <div className="container">
      {/* Header section - logo aur bag icon */}
      <header>
        <div className="logo">🛍️ ShopNow</div>

        {/* Bag icon par click karne par cart sidebar open ho jata hai */}
        <button className="bag-icon" onClick={() => setIsSidebarOpen(true)}>
          👜 ({cartItems.length}) {/* Cart me kitne items hain wo count dikha rahe hain */}
        </button>
      </header>

      {/* Product cards ka grid */}
      <div className="product-grid">
        {/* Products array ko map karke har product ka card bana rahe hain */}
        {products.map((product) => (
          <div key={product.id} className="card">
            <img src={product.image} alt={product.name} /> {/* Product image */}
            <h4>{product.name}</h4>                        {/* Product name */}
            <p>₹{product.price}</p>                        {/* Product price */}
            {/* Button par click karne se product cart me add ho jata hai */}
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>

      {/* Sidebar cart - ye tab dikhega jab isSidebarOpen true hoga */}
      <div className={`cart-sidebar ${isSidebarOpen ? "open" : ""}`}>
        <h3>
          Your Cart
          {/* Close button - sidebar band karne ke liye */}
          <button className="close-btn" onClick={() => setIsSidebarOpen(false)}>
            &times;
          </button>
        </h3>

        {/* Agar cart empty hai to message dikhao */}
        {cartItems.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          // Agar cart me items hain to unki list dikhao
          cartItems.map((item, index) => (
            <div key={index} className="cart-item">
              <img src={item.image} alt={item.name} /> {/* Item image */}
              <div>
                <p>{item.name}</p>                      {/* Item name */}
                <small>₹{item.price}</small>             {/* Item price */}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// Component ko export kar rahe hain taaki App.jsx ya dusre file me use ho sake
export default ProductListPage;
