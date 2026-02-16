import { useState } from 'react'


function App() {

  const[count, setCount] =useState(0);
   const [isVisible, setIsVisible] = useState(true);


  
  return(
    <div>
      <h3>{isVisible}</h3>
      <h1>{count}</h1>
      <h2>{count}</h2>
      <button onClick={()=>setCount(count+1)}>+1</button>
      <button onClick={()=>setCount(count -1)}>-1</button>
      <button onClick={()=>setCount(count - 67)}>-67</button>
      <button onClick={()=>setCount(count *0 )}>reset ts</button>

         <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "Hide" : "Show"} Text
      </button>
    </div>
  )


}

export default App
