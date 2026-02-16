import { useState } from 'react'

function App() {
 
  const [count, setCount] = useState(0);
  const [cookie, setCookie] = useState(0);


  return(
    <div>
      <h1>{count}</h1>
      <h2>here are youre cookies u fatahh: {cookie}</h2>
      <button onClick={()=>setCount(count + 1)}>+1</button>
      <button onClick={()=>setCookie(cookie +1)}>+1 diabites</button>
    </div>
  )


}

export default App
