import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function TodoList() {
  let [todos, setTodos] = useState([]);
  let [newTask, setNewTask] = useState("");

  let addNewTask = () => {
    setTodos((prevTodo) => {
      return [
        ...prevTodo,
        { task: newTask, key: uuidv4(), isCompleted: false },
      ];
    });
    setNewTask("");
  };


  let inputChange = (event) => {
    setNewTask(event.target.value);
  };


  let statusChange = (id) => {
    setTodos((prevTodo)=>prevTodo.map(
      (todo)=>{
        if(todo.key===id) return {...todo,isCompleted:!todo.isCompleted};
        else return todo;
      }
    ))
  };


  function deleteTodo(id) {
    let newTodo = todos.filter((todo) => todo.key != id);
    setTodos(newTodo);
  }


  function upperCaseAll() {
    setTodos((prevTodo) =>
      prevTodo.map((todo) => ({
        ...todo,
        task: todo.task.toUpperCase(),
      }))
    );
  }


  function upperOne(id) {
    setTodos((prevTodo) =>
      prevTodo.map((todo) => {
        if (todo.key === id) return { ...todo, task: todo.task.toUpperCase() };
        else return todo;
      })
    );
  }
  return (
    <div className="todo-container">
      <div className="todo-input-group">
        <input
          type="task"
          placeholder="Enter/Add a new task"
          value={newTask}
          onChange={inputChange}
          className="todo-input-group"
        />
        <button onClick={addNewTask}>Add</button>
      </div>
      <hr />
      <h4>Todo List</h4>
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.key}>
            <span
              style={{ textDecoration: todo.isCompleted ? "line-through" : "none" }}
            >
              {todo.task}
            </span>
            <div className="todo-actions">
              <input
                type="checkbox"
                onChange={()=>statusChange(todo.key)}
                checked={todo.isCompleted}
              />
              <button
                onClick={() => upperOne(todo.key)}
                className="uppercase-btn"
              >
                UpperCase
              </button>
              <button
                onClick={() => deleteTodo(todo.key)}
                className="delete-btn"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      <button className="uppercase-all-btn" onClick={upperCaseAll}>
        UpperCaseAll
      </button>
    </div>
  );
}
