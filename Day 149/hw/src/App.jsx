import { useState } from 'react'

import './App.css'

function App() {

    const [count, setCount] = useState(0);


  const [isHello, setIsHello] = useState(true);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      
      {}
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(prev => prev + 1)}>+</button>
      <button onClick={() => setCount(prev => prev - 1)} style={{ marginLeft: "10px" }}>
        -
      </button>

      <hr style={{ margin: "30px 0" }} />

      {}
      <h2>{isHello ? "Hello" : "Goodbye"}</h2>
      <button onClick={() => setIsHello(prev => !prev)}>
        Change Text
      </button>

    </div>
  );

}
export default App
