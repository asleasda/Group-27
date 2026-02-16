import { useState } from 'react'


function App() {

  const [word, setWord] =useState("hello world")

  const click = () => setText("Goodbye");

  return (

    <div style={backgroundColor='lightblue'}>
      <button onClick={click}></button>
      <button onClick={setCount(count +1)}>Increase</button>
      <button onClick={setCount(count -1)}>Decrease</button>
      <button onClick={setColor(color)}></button>
    </div>
  )


  const [count, setCount] = useState(0);

  const [color, setColor] = useState ["gray"]









}
export default App
// useState გვაძლევს ჩვენ საშუალებას რომ ცვლადის მონაცამებზე(state-ზე), უფრო დინამიკურად და ადვილად ვიმუშაოთ