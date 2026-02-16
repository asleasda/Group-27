import React from "react";

function Profile({ username, country }) {
  return <p>User: {username} from {country}</p>;
}

function Price({ amount }) {
  return <p>Final Price: {amount + 10}</p>;
}


function App() {
  return (
    <div>
      <Profile username="Nika" country="SIX SEVEEENNN" />
      <Price amount={20} />
    </div>
  );
}

export default App;
