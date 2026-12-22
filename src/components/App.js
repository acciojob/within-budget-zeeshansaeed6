import React, { useState } from "react";
import './../styles/App.css';

const items = [
  { name: "Apple", price: 20 },
  { name: "Banana", price: 10 },
  { name: "Neutella", price: 30 },
  { name: "Razor", price: 5 },
  { name: "CornFlakes", price: 15 },
  { name: "Sound Bar", price: 50 },
  { name: "Iphone", price: 80 },
];

const App = () => {
  const [budget, setBudget] = useState("");

  return (
    <div>
      {/* Do not remove the main div */}
      <h4>Enter your budget to check available items:</h4>
      <input type="number" value={budget} onChange={(e) => setBudget(e.target.value)} />
      <table>
        <thead>
          <tr>
            <th colSpan="2">Items you can buy are in Green color</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.name}>
              <td>{item.name}</td>
              <td style={{ color: item.price <= Number(budget) ? "green" : "red" }}>{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
