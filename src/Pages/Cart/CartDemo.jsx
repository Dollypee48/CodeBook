import React, { useState } from "react";
import { toast } from "react-toastify";
import { useTitle } from "../../Hooks/useTitle";
import CartEmpty from "./Component/CartEmpty";
import CartList from "./Component/CartList";
import Checkout from "./Component/Checkout";

const sampleProducts = [
  {
    id: "demo1",
    name: "JavaScript Complete Guide 2024",
    overview: "Master JavaScript with this comprehensive guide including ES2024 features.",
    poster: "https://via.placeholder.com/400x300.png?text=JS+Guide",
    price: 49.99,
    rating: 4.8,
    best_seller: true,
    inStock: true
  },
  {
    id: "demo2",
    name: "React & Next.js Projects",
    overview: "Build 10 full-stack applications with React 18 and Next.js 14.",
    poster: "https://via.placeholder.com/400x300.png?text=React+Projects",
    price: 39.99,
    rating: 4.5,
    best_seller: false,
    inStock: true
  },
  {
    id: "demo3",
    name: "Python Data Science",
    overview: "Learn data analysis, visualization, and machine learning with Python.",
    poster: "https://via.placeholder.com/400x300.png?text=Python+DS",
    price: 59.99,
    rating: 4.7,
    best_seller: true,
    inStock: true
  }
];

export default function CartDemo() {
  useTitle("Cart Demo");
  const [cartItems, setCartItems] = useState([...sampleProducts]);
  const [checkout, setCheckout] = useState(false);

  // Create a cart context-like object to pass to components
  const cartContext = {
    cartList: cartItems,
    total: cartItems.reduce((sum, item) => sum + Number(item.price), 0),
    removeFromCart: (product) => {
      setCartItems(prev => prev.filter(item => item.id !== product.id));
      toast.success("Item removed from cart (demo)");
    },
    clearCart: () => {
      setCartItems([]);
      toast.success("Cart cleared (demo)");
    }
  };

  // Wrap components that expect useCart() context
  const CartListWithContext = () => (
    <CartContextDemo.Provider value={cartContext}>
      <CartList />
    </CartContextDemo.Provider>
  );

  const CheckoutWithContext = () => (
    <CartContextDemo.Provider value={cartContext}>
      <Checkout setCheckout={setCheckout} />
    </CartContextDemo.Provider>
  );

  return (
    <main>
      <section>
        {cartItems.length === 0 ? (
          <CartEmpty />
        ) : (
          <>
            <CartListWithContext />
            {checkout && <CheckoutWithContext />}
          </>
        )}
      </section>
    </main>
  );
}

// Create a demo version of CartContext that doesn't need the full provider setup
const CartContextDemo = {
  Provider: ({ children, value }) => {
    return React.createElement(React.createContext(value).Provider, { value }, children);
  }
};