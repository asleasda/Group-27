import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

const [post, SetPost] = useState(null);
useEffect(()=>{
const fetchPost = asnyc () => {
  try{
    const res = await fetch('https://jsonplaceholder.typicode.com/posts/1')
  }
  fetchPost();
};

}, []);



}



  
export default App
