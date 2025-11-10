import { Router } from 'express'
import { getUsers, newUser, signIn } from '../controllers/UserController.js'

const router = Router()

/* Handles user API  */
router.get('/',getUsers)

router.post('/signup',newUser)

router.post('/signin', signIn)

export default router