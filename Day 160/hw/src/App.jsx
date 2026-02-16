import React, { useState, useId } from "react";

function FormField({ id, label, type, value, onChange }) {
  return (
    <div>
      <label htmlFor={id}>{label}:</label>
      <input id={id} type={type} value={value} onChange={onChange} />
    </div>
  );
}

function App() {
  const form1Id = useId();
  const form2Id = useId();

  const [form1Data, setForm1Data] = useState({ name: "", email: "" });
  const [form2Data, setForm2Data] = useState({ username: "", password: "" });

  const [colors, setColors] = useState([
    { id: useId(), label: "Red", checked: false },
    { id: useId(), label: "Green", checked: false },
    { id: useId(), label: "Blue", checked: false },
  ]);

  const [fruits, setFruits] = useState([
    { id: useId() + "-0", label: "Apple", checked: false },
    { id: useId() + "-1", label: "Banana", checked: false },
  ]);
  const [newFruit, setNewFruit] = useState("");

  const toggleColor = (index) => {
    const updated = [...colors];
    updated[index].checked = !updated[index].checked;
    setColors(updated);
  };

  const toggleFruit = (index) => {
    const updated = [...fruits];
    updated[index].checked = !updated[index].checked;
    setFruits(updated);
  };

  const addFruit = () => {
    if (newFruit.trim() === "") return;
    const id = useId() + "-" + fruits.length;
    setFruits([...fruits, { id, label: newFruit, checked: false }]);
    setNewFruit("");
  };

  return (
    <div>
      <h2>Form 1</h2>
      <FormField
        id={`${form1Id}-name`}
        label="Name"
        type="text"
        value={form1Data.name}
        onChange={(e) => setForm1Data({ ...form1Data, name: e.target.value })}
      />
      <FormField
        id={`${form1Id}-email`}
        label="Email"
        type="email"
        value={form1Data.email}
        onChange={(e) =>
          setForm1Data({ ...form1Data, email: e.target.value })
        }
      />

      <h2>Form 2</h2>
      <FormField
        id={`${form2Id}-username`}
        label="Username"
        type="text"
        value={form2Data.username}
        onChange={(e) =>
          setForm2Data({ ...form2Data, username: e.target.value })
        }
      />
      <FormField
        id={`${form2Id}-password`}
        label="Password"
        type="password"
        value={form2Data.password}
        onChange={(e) =>
          setForm2Data({ ...form2Data, password: e.target.value })
        }
      />

      <hr />

      <h2>Favorite Colors</h2>
      {colors.map((color, index) => (
        <div key={color.id}>
          <input
            type="checkbox"
            id={color.id}
            checked={color.checked}
            onChange={() => toggleColor(index)}
          />
          <label htmlFor={color.id}>{color.label}</label>
        </div>
      ))}
      <p>
        Selected:{" "}
        {colors.filter((c) => c.checked).map((c) => c.label).join(", ")}
      </p>

      <hr />

      <h2>Fruits</h2>
      {fruits.map((fruit, index) => (
        <div key={fruit.id}>
          <input
            type="checkbox"
            id={fruit.id}
            checked={fruit.checked}
            onChange={() => toggleFruit(index)}
          />
          <label htmlFor={fruit.id}>{fruit.label}</label>
        </div>
      ))}
      <input
        type="text"
        value={newFruit}
        onChange={(e) => setNewFruit(e.target.value)}
        placeholder="New fruit"
      />
      <button onClick={addFruit}>Add Fruit</button>
      <p>Selected: {fruits.filter((f) => f.checked).map((f) => f.label).join(", ")}</p>
    </div>
  );
}

export default App;
