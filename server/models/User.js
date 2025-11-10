import { pool } from '../helper/db.js'

/* Contains database queries for user management */
/* Part of MVC */
const selectAllUsers = async() => {
    return await pool.query('SELECT * FROM account')
}

const insertNewUser = async(email,password)=>{
    return await pool.query('INSERT INTO account (email, password) VALUES ($1, $2) RETURNING *', [email, password])
}

const signinUser = async(email)=>{
    return await pool.query('SELECT * FROM account WHERE email=$1', [email])
}

export { selectAllUsers, insertNewUser, signinUser }