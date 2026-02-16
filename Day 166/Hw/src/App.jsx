import React, { useReducer, useState } from "react";


const initialState = {
  todos: []
};


function todoReducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        todos: [
          ...state.todos,
          { id: Date.now(), text: action.payload }
        ]
      };

    case "CLEAR_TODO":
      return state *0
    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload)
      };

    default:
      return state;
  }
}

function TodoApp() {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [text, setText] = useState("");

  const addTodo = () => {
    if (text.trim() === "") return;

    dispatch({
      type: "ADD_TODO",
      payload: text
    });

    setText("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo App</h2>

      {}
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="შეიყვანე Todo"
      />
      <button onClick={addTodo}>დამატება</button>

      {}
      <ul>
        {state.todos.map(todo => (
          <li key={todo.id}>
            {todo.text}
            <button
              onClick={() =>
                dispatch({
                  type: "DELETE_TODO",
                  payload: todo.id
                })
              }
            >
              წაშლა
            </button>
          </li>
        ))}
      </ul>

      {}
      <p>სულ Todo-ები: {state.todos.length}</p>
    </div>
  );
}

export default TodoApp;
