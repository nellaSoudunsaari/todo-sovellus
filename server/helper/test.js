import fs from 'fs'
import path from 'path'
import jwt from 'jsonwebtoken'
import { hash } from 'bcrypt'
import { pool } from './db.js'

const __dirname = import.meta.dirname

/* Testcases for testdb */
const initializeTestDb = () => {
    const sql = fs.readFileSync(path.resolve(__dirname, '../testtodo.sql'), 'utf8')

    pool.query(sql, (err)=>{
        if(err){
            console.error('Error initializing database: ', err)
        } else {
            console.log('Test database initialized successfully')
        }

    })
}

const insertTestUser = (user) =>{
    hash(user.password, 10, (err, hashedPassword) =>{
        if(err){
            console.error('Error hashing password: ', err)
            return
        }
        pool.query('INSERT INTO account (email, password) VALUES ($1, $2)',
            [user.email, hashedPassword],
            (err,result)=>{
                if(err){
                    console.error('Error inserting test user: ',err)
                } else {
                    console.log('Test user inserted successfully')
                }
            }
        )

    })
}

const getToken = (email) =>{
    return jwt.sign({ email }, process.env.JWT_SECRET_KEY)
}

export { initializeTestDb, insertTestUser, getToken }