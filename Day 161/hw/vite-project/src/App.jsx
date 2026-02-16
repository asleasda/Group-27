import { useState } from 'react'


function App() {
function NameForm() {
  const [name, setName] = useState("");

  const handleChange = (event) => {
    setName(event.target.value);
  };

function EmailForm() {
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`შეყვანილი email არის: ${email}`);
  };

}
  return (
     <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Enter thesa email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">გაგზავნა</button>


       <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={handleChange}
      />
    </form>
    
    
  );
  

  
  

  
} []}

export default App
