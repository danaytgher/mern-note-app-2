import express from 'express'
import User from '../models/User.js'
import { protect } from '../middleware/auth.js'
import jwt from 'jsonwebtoken'

const router = express.Router()

router.post('/register', async (req, res) => {
  try {
    const { username,  email, password } = req.body

    if (!username || !password || !email) {
      return res.status(400).json({
        message: 'please fill all the fields',
      })
    }

    const user = await User.create( {
      username,
      email,
      password,
    }
    )
     
    const token = generateToken(user._id)

    res.status(201).json({
      _id: user._id,
      username: user.username,
      email: user.email,
      token,
    })
  } catch (error) {
      return res.status(500).json({
      message: error.message,
    })
  }
})

router.post('/login', async (req, res) => {
    const {email, password} = req.body

    try {
       if ( !password || !email) {
      return res.status(400).json({
        message: 'please fill all the fields',
      })
    }
       
      const user = await User.findOne({email})
       

      if(!user || !(await user.matchPassword(password))) {

         return res.status(401).json({ message: 'invalid credentials'})
      }
      const token = generateToken(user._id)

      res.json({
       id: user._id,
       username: user.username,
       email: user.email ,
       token
      })
    
    }catch(err) {

 return res.status(500).json({message: 'server error'})
    }
})


router.get('/me', protect, async (req, res) => {
  res.status(200).json(req.user)
})

const generateToken = (id) => {
  return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: "30d"})
}

export default router