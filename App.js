import React, { useState, useCallback } from "react";

// Child Component
const Child = React.memo(({ onButtonClick }) => {
  console.log("Child component rendered");

  return (
    <button onClick={onButtonClick}>
      Child Button
    </button>
  );
});

function App() {
  const [count, setCount] = useState(0);

  // Memoized event handler using useCallback
  const handleClick = useCallback(() => {
    console.log("Child button clicked");
  }, []);

  console.log("Parent component rendered");

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment Count
      </button>

      <Child onButtonClick={handleClick} />
    </div>
  );
}

export default App;
