import { selectAllUsers,insertNewUser,signinUser } from "../models/User.js"
import { ApiError } from "../helper/apiError.js"
import { compare, hash } from 'bcrypt'
import jwt from 'jsonwebtoken'

const { sign } = jwt

/* Handles user-side requests, data validation, error handling and software logic */
/* Part of MVC */
const getUsers = async(req,res,next)=>{
    try{
        const result = await selectAllUsers()
        return res.status(200).json(result.rows || [])
    } catch(error) {
        return next(error)
    }
}

const newUser = async(req,res,next)=>{
    const { user } = req.body

    try{
        if(!user || !user.email || !user.password) {
            return next(new ApiError('Email and password are required', 400))
        }

        hash(user.password, 10, async (err, hashedPassword) => {
            if (err){ 
                console.log("Error: ",err)
                return next(err)
            }

            const result = await insertNewUser(user.email, hashedPassword)
            return res.status(201).json({ id: result.rows[0].id, email: user.email})            
        })
    } catch(error){
        console.log("Error: ",error)
        return next(error)
    }
}

const signIn = async(req,res,next)=>{
    const { user } = req.body

    try{
        if(!user || !user.email || !user.password){
            return next(new ApiError('Email and password are required', 400))
        }

        const result = await signinUser(user.email)
        
        if(result.rows.length === 0){
            return next(new ApiError('User not found', 404))
        }

        const dbUser = result.rows[0]

        compare(user.password, dbUser.password, (err, isMatch)=>{
            if(err) return next(err)

            if(!isMatch){
                return next(new ApiError('Invalid password', 401))
            }
        })

        const token = sign({ user: dbUser.email }, process.env.JWT_SECRET_KEY)
        return res.status(200).json({
            id: dbUser.id,
            email: dbUser.email,
            token
        })
    } catch(error){
        console.log("Error: ",error)
        return next(error)
    }
}

export { getUsers,newUser,signIn }