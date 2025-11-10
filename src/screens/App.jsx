import { useEffect, useState } from 'react'
import '../App.css'
import axios from 'axios'
import Row from '../components/row.jsx'
import { useUser } from '../context/useUser.jsx'

const url = "http://localhost:3001"

/* Part of MVC */
function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])
  const { user } = useUser()


  /* HTTP-calls */
  useEffect(() =>{
    axios.get(url)
    .then(response =>{
      setTasks(response.data)
    })
    .catch(error => {
      alert(error.response.data ? error.response.data.message : error)
    })
  }, [])

  /* Site functions, sending and reciving modified data */
  const addTask = () => {
    const headers = {headers: {Authorization: user.token}}
    const newTask = { description: task }

    axios.post(url + "/create", {task:newTask}, headers)
    .then(response =>{
        setTasks([...tasks,response.data])
        setTask('')
    })
    .catch(error =>{
      alert(error.response ? error.response.data.message : error)
      console.log("add task")
    })
  }

  const deleteTask = (deleted) => {
    const headers = {headers: {Authorization: user.token}}
    console.log(headers)
    axios.delete(url + "/delete/" + deleted,headers)
    .then(response => {
      setTasks(tasks.filter(item => item.id !== deleted))
    })
    .catch(error =>{
      alert(error.response ? error.response.data.message : error)
      console.log("delete task")
    })
  }

  /* Notes taking-logic and site structure */
  return (
    <div id="container">
      <h1>To-dos</h1>
      <form>
        <input 
        placeholder='Add new task'
        value={task}
        onChange={e => setTask(e.target.value)}
        onKeyDown={ e => {
          if (e.key === 'Enter') {
            e.preventDefault()
            addTask()
          }
        }}
        />
      </form>
      <ul>
        {tasks.map(item =>(
          <Row item={item} key={item.id} deleteTask={deleteTask}/>
        ))
        }
      </ul>
    </div>
  )
}

export default App
