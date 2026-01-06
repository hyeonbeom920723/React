import { useState } from "react";
import "./App.css";

function App() {
  const [counter, setCounter] = useState(0);
  const increase = () => {
    setCounter((prev) => prev + 1);
  };
  return (
    <>
      <div>{counter}</div>
      <button onClick={increase}>Click</button>
    </>
  );
}

export default App;
