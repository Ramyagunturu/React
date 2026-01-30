import React, { useReducer } from "react";
// import React, { useState } from "react";
import "./App.css";
//   function App() { const [task, setTask] = useState(""); 
//     const [tasks, setTasks] = useState([]); 
//     const [filter, setFilter] = useState("All");
//      const addTask = () => { 
//       if (task.trim() === "") return; 
//       setTasks([...tasks, { text: task, completed: false }]);
//        setTask(""); 
//       }; 
//        const toggleComplete = (index) => { 
//         setTasks( tasks.map((t, i) =>
//            i === index ? { ...t, completed: !t.completed } : t 
//       ) 
//     );
//    }; 
//    const deleteTask = (index) => 
//     { setTasks(tasks.filter((_, i) => i !== index));
//      };

const setTasks = "setTasks";
const addTasks = "addTasks";
const toggleTasks = "toggleTasks";
const deleteTasks = "deleteTasks";
const setFilter = "setFilter";

const initialState = {
  task: "",
  tasks: [],
  filter: "All",
};

const handlers = {
  [setTasks]: (state, action) => ({
    ...state,
    task: action.payload,
  }),

  [addTasks]: (state) => {
    if (state.task.trim() === "") return state;
    return {
      ...state,
      tasks: [...state.tasks, { text: state.task, completed: false }],
      task: "",
    };
  },

  [toggleTasks]: (state, action) => ({
    ...state,
    tasks: state.tasks.map((t, i) =>
      i === action.payload ? { ...t, completed: !t.completed } : t
    ),
  }),

  [deleteTasks]: (state, action) => ({
    ...state,
    tasks: state.tasks.filter((_, i) => i !== action.payload),
  }),

  [setFilter]: (state, action) => ({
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
            value={state.task}
            onChange={(e) =>
              dispatch({ type: setTasks, payload: e.target.value })
            }
          />
          <button
            className="add-btn"
            onClick={() => dispatch({ type: addTasks })}
          >
            +
          </button>
        </div>

        <select
          value={state.filter}
          onChange={(e) =>
            dispatch({ type: setFilter, payload: e.target.value })
          }
        >
          <option value="All">All</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
        </select>
      </div>

      <div className="list">
        {filteredTasks.map((t, index) => (
          <div className="task" key={index}>
            <span className={t.completed ? "done" : ""}>
              {t.text}
            </span>

            <div className="actions">
              <button
                className="complete"
                onClick={() =>
                  dispatch({ type: toggleTasks, payload: index })
                }
              >
                ✓
              </button>
              <button
                className="delete"
                onClick={() =>
                  dispatch({ type: deleteTasks, payload: index })
                }
              >
                🗑
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
