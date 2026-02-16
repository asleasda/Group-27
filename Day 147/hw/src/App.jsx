import { useState } from 'react'


import './App.css'

function App() {

const [word, setWord] = useState(false)

  const handleClick = () => {
    setShow(!show);
  };

return(  
  
  <button onClick={handleClick}>
        Show
      </button>

      
)

 {show && <h2>Hello World</h2>}

}

export default App
