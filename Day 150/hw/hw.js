let root = ReactDOM.createRoot(document.getElementById('root'))



function Text() {
  const [t, setT] = useState('');

  return (
    <div>
      <input
        type="text"  value={text} onChange={(e) => setT(e.target.value)}
        placeholder="Type stuff"
      /><p>Yourt Text: {t}</p>
    </div>
  );
}




function Fruits() {
  const fruitess = ["bananna", "apple", "kiwi"];

  return (
    <ul>
      {fruitess.map((fruit, index) => (<li key={index}>{fruit}</li>
      ))}
    </ul>
  );
}







function TodoList() {
  const [thetask, settheTask] = useState('');  const [tasks, setTasks] = useState([]);

  const handleAddTask = () => {
    if (thetask.trim()) {
      setTasks([...tasks, thetask]);
      settheTask('');
    }
  };

  const handleDeleteTask = (taskToDelete) => {
    setTasks(tasks.filter(t => t !== taskToDelete));
  };

  return (
    <div>
      <input
        type="text"
        value={thetask}
        onChange={(e) => settheTask(e.target.value)}
        placeholder="Enter a task"
      />
      <button onClick={handleAddTask}>Add Task</button>
      <ul>
        {tasks.map((taskItem, index) => (
          <li key={index}>
            {taskItem} 
            <button onClick={() => handleDeleteTask(taskItem)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}


