import { useState } from 'react'

function App() {
  useEffect(()=>{
    console.log("Component sixsevevnd")
  }, []);
  

  useEffect(()=>{
    document.title = "my first sixseven useffect"
  })
}


  const [count, setCount] =useState(0)
  
  useEffect(()=>{
    console.log("number has been sixseve- ok sorry")
  }, [count])


    useEffect(() => {
    const timer = setTimeout(() => {
      console.log("Hello after 2 seconds");
    }, 2000);
  })

