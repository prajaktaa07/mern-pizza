import React, { useEffect, useState } from "react";
import axios from "axios";

function PizzaList() {
  const [pizzas, setPizzas] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/pizzas")
      .then((res) => {
        setPizzas(res.data);
      })
      .catch((err) => {
        console.error("Error fetching pizzas:", err);
      });
  }, []);

  return (
    <div className="pizza-list">
      <h2>🍕 Pizza Menu</h2>
      {pizzas.length === 0 ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {pizzas.map((pizza) => (
            <li key={pizza._id}>
              {pizza.name} - ₹{pizza.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PizzaList;
