import { useState, useEffect } from 'react'


function App() {
  const [todo, setTodo] = useState(null);
  cosnt [post, setPost] = useState(null);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then(response => response.json())
      .then((data) => {
        const complateTodo = data.filter((todo) => todo.complated === false);
        setTodo(complateTodo);
      })
  }, [])

  
  useEffect(() =>{
    fetch("https://jsonplaceholder.typicode.com/posts")
    .then(response  => response.json() )
    .then((data) =>{
      const slicing= data.slice(0,6);
    
    })
  }, [])


}



export default App;
