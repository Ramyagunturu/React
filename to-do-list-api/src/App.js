import React, { useReducer, useEffect } from "react";
import axios from "axios";
import "./App.css";

const set_task = "set_task";
const add_task = "add_task";
const toggle_task = "toggle_task";
const delete_task = "delete_task";
const set_filter = "set_filter";

const fetch_start = "fetch_start";
const fetch_success = "fetch_success";
const fetch_error = "fetch_error";

const initialState = {
  task: "",         
  tasks: [],
  filter: "All",
  loading: false,
  error: null,
};

const handlers = {
  [set_task]: (state, action) => ({
    ...state,
    task: action.payload,
  }),

  [fetch_start]: (state) => ({
    ...state,
    loading: true,
    error: null,
  }),

  [fetch_success]: (state, action) => ({
    ...state,
    loading: false,
    tasks: action.payload,
  }),

  [fetch_error]: (state, action) => ({
    ...state,
    loading: false,
    error: action.payload,
  }),

  [add_task]: (state) => ({
    ...state,
    task: "", 
  }),

  [toggle_task]: (state, action) => ({
    ...state,
    tasks: state.tasks.map((t) =>
      t.id === action.payload
        ? { ...t, completed: !t.completed }
        : t
    ),
  }),

  [delete_task]: (state, action) => ({
    ...state,
    tasks: state.tasks.filter((t) => t.id !== action.payload),
  }),

  [set_filter]: (state, action) => ({
    ...state,
    filter: action.payload,
  }),
};

const reducer = (state, action) =>
  handlers[action.type]
    ? handlers[action.type](state, action)
    : state;

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const fetchTasks = async () => {
      dispatch({ type: fetch_start });

      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/todos?_limit=10"
        );
        console.log("Fetched tasks:", response.data);
        dispatch({
          type: fetch_success,
          payload: response.data,
        });
      } catch (error) {
        dispatch({
          type: fetch_error,
          payload: error.message,
        });
      }
    };
    fetchTasks();
  }, []);

  const addTaskHandler = async () => {
    if (state.task.trim() === "") return;

    try {
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/todos",
        {
          title: state.task,
          completed: false,
        }
      );

      dispatch({
        type: fetch_success,
        payload: [...state.tasks, response.data],
      });

      dispatch({ type: add_task });
    } catch (error) {
      alert("Error adding task");
    }
  };

  const toggleTaskHandler = async (id) => {
    const task = state.tasks.find((t) => t.id === id);

    try {
      await axios.put(
        `https://jsonplaceholder.typicode.com/todos/${id}`,
        {
          ...task,
          completed: !task.completed,
        }
      );

      dispatch({ type: toggle_task, payload: id });
    } catch (error) {
      alert("Error updating task");
    }
  };

  const deleteTaskHandler = async (id) => {
    try {
      await axios.delete(
        `https://jsonplaceholder.typicode.com/todos/${id}`
      );

      dispatch({ type: delete_task, payload: id });
    } catch (error) {
      alert("Error deleting task");
    }
  };

  const filteredTasks = state.tasks.filter((t) => {
    if (state.filter === "Completed") return t.completed;
    if (state.filter === "Pending") return !t.completed;
    return true;
  });

  return (
    <div className="app">
      <h1>ToDo List</h1>
      <div className="controls">
        <div className="input-wrapper">
          <input
            type="text"
            id="task"
            name="task"
            value={state.task}
            onChange={(e) =>
              dispatch({ type: set_task, payload: e.target.value })}/>
          <button className="add-btn" onClick={addTaskHandler}> + </button>
        </div>
        <select
          id="filter"
          name="filter"
          value={state.filter}
          onChange={(e) =>
            dispatch({ type: set_filter, payload: e.target.value })}>
          <option>All</option>
          <option>Completed</option>
          <option>Pending</option>
        </select>
      </div>
      <div className="list">
        {filteredTasks.map((t) => (
          <div className="task" key={t.id}>
            <span className={t.completed ? "done" : ""}>
              {t.title}
            </span>
            <div className="actions">
              <button
                className="complete"
                onClick={() => toggleTaskHandler(t.id)}>✓</button>
              <button
                className="delete"
                onClick={() => deleteTaskHandler(t.id)}>🗑</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;