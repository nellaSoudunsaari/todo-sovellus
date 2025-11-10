import { pool } from '../helper/db.js'

/* Contains database queries for todo-list management */
/* Part of MVC */
const selectAllTasks = async() => {
    return await pool.query('SELECT * FROM tasks')
}

const insertTask = async(description) =>{
    return await pool.query('INSERT INTO tasks (description) VALUES ($1) RETURNING *', [description])
}

const deleteTask = async(id) =>{
    return await pool.query('DELETE FROM tasks WHERE id=$1', [id])
}

export { selectAllTasks, insertTask, deleteTask }