import { useState, useReducer } from 'react'

// 1)შექმენი მარტივი ქაუნთერი useReducer-ის გამოყენებით, სადაც იქნება ორი ღილაკი – გაზრდა (+1) და შემცირება (-1).

function reducer(state, action) {
  switch (action.type) { 
    case "Plus":
      return state + 1;
    case "Minus":
      return state - 1;
    case "nullify":
      return state * 0;
    case "chooser":
      return state + action.payload;

     case "task":
      return [...state, action.payload];
    default:


    
      return state;
  }
}function Counting() {
  const [count, dispatch] = useReducer(reducer, 0);
   const [tasks, dispatc] = useReducer(reducer, []);
  const [input, setInput] = useState("");
  
  const addTask = () => {
    if (input.trim() === "") return;

    dispatc({
      type: "task",
      payload: input,
    });

    setInput("");
  };

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => dispatch({ type: "Plus" })}>
        +
      </button>

      <button onClick={() => dispatch({ type: "Minus" })}>
        -
      </button>

      <h2>Count: {count}</h2>
      <button onClick={() => dispatch({type: "nullify"})}>
        nullify
      </button>


      <h2>Count: {count}</h2>
      <button onClick={() => dispatch({ type: "chooser", payload: 1 })}>
        +1
      </button>

      <button onClick={() => dispatch({ type: "chooser", payload: 5 })}>
        +5
      </button>

      <button onClick={() => dispatch({ type: "chooser", payload: 10 })}>
        +10
      </button>

      <h2> List</h2>

      <input
        type="text"
        value={input}
        placeholder="ჩაწერფე აქ"
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={addTask}>დამატება</button>

      <ul></ul>

       <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>

    </div>
  );
}












export default Counting
