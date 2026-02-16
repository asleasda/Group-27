import { useState } from 'react'



  // Props (properties) არის მონაცემები,
// რომლებიც parent კომპონენტიდან გადაეცემა child კომპონენტს.

// Props გამოიყენება:
// - მონაცემების გადასაცემად კომპონენტებს შორის
// - კომპონენტის reusable (ხელახლა გამოყენებადი) გასაკეთებლად
// - დინამიური ინფორმაციის საჩვენებლად

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      
      {}
      <Message text="Hello Kocho!" />

      {}
      <UserInfo name="Nika" age={15} />

    </div>
  );
}



function Message({ text }) {
  return <h2>{text}</h2>;
}



function UserInfo({ name, age }) {
  return (
    <div>
      <h3>Name: {name}</h3>
      <h3>Age: {age}</h3>
    </div>
  );
}
}
export default App
