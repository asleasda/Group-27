import { useState } from 'react'


function NameInput() {
  const [name, setName] = useState('');

  
  const nameLength = name.length;


    return (
    <div>
      <h2>Name input right herebbbb</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Ernter the name"
      />
      <p>Length: {nameLength}</p>
    </div>
  );
}

export default App
