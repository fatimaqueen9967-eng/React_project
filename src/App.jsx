import { useState, useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import { FaRegSave } from "react-icons/fa";
import { v4 as uuidv4 } from 'uuid'

function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])


  const [showFinished, setshowFinished] = useState(false)


  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }

  }, [])



  const saveToLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }




  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    saveToLS()
  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    saveToLS()
  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    saveToLS()
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id == id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS()
  }


  return (
  <>
    <Navbar />
    <div className="mx-3 md:container md:mx-auto rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white my-8 p-6 min-h-[80vh] md:w-[40%] shadow-2xl border border-indigo-800/30">
      <h1 className="font-bold text-center text-3xl mb-1">iTask</h1>
      <p className="text-center text-indigo-300 mb-6">Manage your tasks at one place</p>

      <div className="addTodo mb-8 flex flex-col gap-3">
        <div className="flex gap-2">
          <input
            onChange={handleChange}
            value={todo}
            type="text"
            placeholder="What needs to be done?"
            className="flex-1 bg-white text-black rounded-full px-5 py-2 outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
          />
          <button
            onClick={handleAdd}
            disabled={todo.length <= 3}
            className="bg-indigo-600 hover:bg-indigo-800 disabled:opacity-40 disabled:cursor-not-allowed p-3 text-white rounded-full transition-all duration-300"
          >
            <FaRegSave />
          </button>
        </div>
      </div>

      <label className="flex items-center gap-2 mb-4 text-indigo-200 cursor-pointer w-fit">
        <input onChange={toggleFinished} type="checkbox" checked={showFinished} className="accent-indigo-500 w-4 h-4" />
        Show finished
      </label>

      <h2 className="text-lg font-semibold mb-3 border-b border-indigo-800 pb-2">Your todos</h2>

      <div className="todos flex flex-col gap-3">
        {todos.length === 0 && (
          <div className="text-lg text-center text-indigo-300 my-6">No todos to display 🎉</div>
        )}
        {todos.map((item) => {
          return (
            (showFinished || !item.isCompleted) && (
              <div
                key={item.id}
                className="todo flex items-center justify-between bg-indigo-950/50 hover:bg-indigo-900/60 rounded-xl px-4 py-3 transition-all duration-200"
              >
                <div className="flex items-center gap-3">
                  <input
                    name={item.id}
                    onChange={handleCheckbox}
                    type="checkbox"
                    checked={item.isCompleted}
                    className="accent-indigo-500 w-4 h-4"
                  />
                  <span className={item.isCompleted ? "line-through text-indigo-400" : ""}>
                    {item.todo}
                  </span>
                </div>
                <div className="buttons flex gap-2">
                  <button
                    onClick={(e) => handleEdit(e, item.id)}
                    className="bg-indigo-600 hover:bg-indigo-800 p-2 text-white rounded-lg transition-all duration-200"
                  >
                    <CiEdit />
                  </button>
                  <button
                    onClick={(e) => handleDelete(e, item.id)}
                    className="bg-indigo-600 hover:bg-indigo-800 p-2 text-white rounded-lg transition-all duration-200"
                  >
                    <MdDelete />
                  </button>
                </div>
              </div>
            )
          )
        })}
      </div>
    </div>
  </>
)
}

export default App
