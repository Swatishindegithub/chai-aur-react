import { useState } from "react";

function App()
  const [count, setCount] = useState(0);
  const handleclick=()=>{
    setCount(count+1);
    setCount(count+1);
    setCount(count+1);
    console.log("wrong count",count);
  };
const correctClick=()=>{
  setCount((prev=>prev+1));
  setCount((prev=>prev+1));
  setCount((prev=>prev+1));
};
  return (
    <>
      <h1>Counter: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>
      <button onClick={handleclick}>increse by 3</button>
      <button onClick={correctClick}>increase by 3 in correct way</button>
    </>
  );
}

export default App;