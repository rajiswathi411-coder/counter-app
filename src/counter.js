import React, { useState } from "react";
import "./counter.css"; 

const Counter = () => {
  // Step 1: Initialize state
  const [count, setCount] = useState(0);

  // Step 2: Handlers for buttons
  const increment = () => setCount(count + 1);

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => setCount(0);

  return (
    <div className="counter-container">
      <h1>Counter Application</h1>
      <h2>Count: {count}</h2>

      {/* Conditional rendering */}
      {count === 0 && <p className="warning">Minimum limit reached</p>}

      <div className="button-container">
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
};

export default Counter;