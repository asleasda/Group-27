let root = ReactDOM.createRoot(document.getElementById('root'))



function TextChange() {
  const [text, setText] = useState("Hello!");

  const handleClick = () => {
    setText(text === "Hello!" ? "Goodbye!" : "Hello!");
  };

  return (
    <div>
      <p>{text}</p>
      <button onClick={handleClick}>Change Text</button>
    </div>
  );
}

export default TextChange;

root.render(<App />)