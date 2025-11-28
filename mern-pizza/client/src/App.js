import React, { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./MyComponents/Navbar";
import PizzaCard from "./MyComponents/pizzaCard";
import Cart from "./MyComponents/Cart";
import { Routes, Route } from "react-router-dom";
import Login from "./MyComponents/Login";
import Signup from "./MyComponents/SignUp";
import MyOrders from "./MyComponents/MyOrders";
import Account from "./MyComponents/Accounts";

const pizzas = [
  {
    name: "Pepper Barbecue Chicken",
    item: {
      sizes: ["small", "medium", "large"],
      prices: {
        small: 200,
        medium: 300,
        large: 400,
      },
      description:
        "A delicious chicken dish with a sweet and spicy barbecue sauce, served with chicken.",
      category: "non-veg",
      images: [
        "https://i.pinimg.com/originals/b1/38/4d/b1384d7a6d658b737c3585346e53c63b.jpg",
      ],
    },
  },
  {
    name: "Margherita",
    item: {
      sizes: ["small", "medium", "large"],
      prices: {
        small: 150,
        medium: 250,
        large: 350,
      },
      description: "Classic delight with 100% real mozzarella cheese.",
      category: "veg",
      images: ["https://www.dominos.co.in/files/items/Margherit.jpg"],
    },
  },
  {
    name: "Farmhouse",
    item: {
      sizes: ["small", "medium", "large"],
      prices: {
        small: 200,
        medium: 300,
        large: 400,
      },
      description:
        "Delightful combination of onion, capsicum, tomato, and grilled mushroom.",
      category: "veg",
      images: ["https://www.dominos.co.in/files/items/Farmhouse.jpg"],
    },
  },
  {
    name: "Peppy Paneer",
    item: {
      sizes: ["small", "medium", "large"],
      prices: {
        small: 220,
        medium: 320,
        large: 420,
      },
      description:
        "Flavorful trio of juicy paneer, crisp capsicum, and spicy red paprika.",
      category: "veg",
      images: ["https://www.dominos.co.in/files/items/Peppy_Paneer.jpg"],
    },
  },
  {
    name: "Chicken Sausage",
    item: {
      sizes: ["small", "medium", "large"],
      prices: {
        small: 250,
        medium: 350,
        large: 450,
      },
      description:
        "American classic! Spicy, cheesy, loaded with chicken sausage.",
      category: "non-veg",
      images: ["https://www.dominos.co.in/files/items/Chicken_Sausage.jpg"],
    },
  },
  {
    name: "Veg Extravaganza",
    item: {
      sizes: ["small", "medium", "large"],
      prices: {
        small: 270,
        medium: 370,
        large: 470,
      },
      description:
        "Loaded with black olives, capsicum, onion, grilled mushroom, corn, tomato, and jalapeno with extra cheese.",
      category: "veg",
      images: ["https://www.dominos.co.in/files/items/Veg_Extravaganza.jpg"],
    },
  },
  {
    name: "Mexican Green Wave",
    item: {
      sizes: ["small", "medium", "large"],
      prices: {
        small: 230,
        medium: 330,
        large: 430,
      },
      description:
        "Mexican herbs sprinkled on onion, capsicum, tomato, and jalapeno.",
      category: "veg",
      images: ["https://www.dominos.co.in/files/items/Mexican_Green_Wave.jpg"],
    },
  },
  {
    name: "Cheese n Corn",
    item: {
      sizes: ["small", "medium", "large"],
      prices: {
        small: 220,
        medium: 320,
        large: 420,
      },
      description: "Sweet & juicy golden corn and 100% real mozzarella cheese.",
      category: "veg",
      images: [
        "https://th.bing.com/th/id/OIP.74hK9ayc_xRVssoMvd7JrAHaFF?w=242&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",
      ],
    },
  },
  {
    name: "Deluxe Veggie",
    item: {
      sizes: ["small", "medium", "large"],
      prices: {
        small: 240,
        medium: 340,
        large: 440,
      },
      description:
        "Veggie lovers’ choice, topped with onions, capsicum, mushrooms, and tomatoes.",
      category: "veg",
      images: ["https://www.dominos.co.in/files/items/Deluxe_Veggie.jpg"],
    },
  },
  {
    name: "Double Cheese Margherita",
    item: {
      sizes: ["small", "medium", "large"],
      prices: {
        small: 250,
        medium: 350,
        large: 450,
      },
      description:
        "A classic delight loaded with extra cheese and a generous amount of mozzarella.",
      category: "veg",
      images: [
        "https://www.dominos.co.in/files/items/Double_Cheese_Margherita.jpg",
      ],
    },
  },
  {
    name: "Italiano Chicken Sausage",
    item: {
      sizes: ["small", "medium", "large"],
      prices: {
        small: 270,
        medium: 370,
        large: 470,
      },
      description:
        "A true Italian sausage treat with seasoned chicken, mozzarella cheese, and herbs.",
      category: "non-veg",
      images: [
        "https://www.dominos.co.in/files/items/Italiano_Chicken_Sausage.jpg",
      ],
    },
  },
  {
    name: "Paneer Makhani",
    item: {
      sizes: ["small", "medium", "large"],
      prices: {
        small: 260,
        medium: 360,
        large: 460,
      },
      description:
        "Indian paneer lovers' delight with paneer makhani and spicy toppings.",
      category: "veg",
      images: ["https://www.dominos.co.in/files/items/Paneer_Makhani.jpg"],
    },
  },
];

function App() {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const addToCart = (pizza) => {
    setCart([...cart, pizza]);
  };
  const placeOrder = () => {
    setOrders([...orders, cart]);
    setCart([]);
  };
  return (
    <div className="App">
      {" "}
      <Navbar />{" "}
      <header className="App-header">
        {" "}
        <h1>Pizza Menu</h1>{" "}
      </header>{" "}
      <Routes>
        {" "}
        <Route
          path="/"
          element={
            <div className="pizza-menu">
              {" "}
              {pizzas.map((pizza) => (
                <PizzaCard
                  key={pizza.name}
                  pizza={pizza}
                  addToCart={addToCart}
                />
              ))}{" "}
            </div>
          }
        />{" "}
        <Route path="/login" element={<Login />} />{" "}
        <Route path="/signup" element={<Signup />} />{" "}
        <Route
          path="/cart"
          element={<Cart cartItems={cart} placeOrder={placeOrder} />}
        />{" "}
        <Route path="/my-orders" element={<MyOrders orders={orders} />} />{" "}
        <Route path="/account" element={<Account />} />{" "} 
        {/* Add Account route */}{" "}
      </Routes>{" "}
    </div>
  );
}
export default App;



