import express from 'express'
import Note from '../models/Note.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()




router.get('/',protect, async (req , res) => {
    try {
        
       const notes = await Note.find().sort({ createdAt: -1 })
        
        res.json(notes)
    } catch(err) {
     console.error('Get all notes error:', err);
     res.status(500).json({message: 'server error'})
    }
})


router.post('/', protect, async (req,res) => {
    const {title, description} = req.body

    try {
      if(!title || !description) {
        return res.status(400).json({message: "please fill all the fields"})
      }
      const note = await Note.create({
        title,
        description,
        createdBy: req.user._id,
      })
      console.log("Creating note for user:", req.user._id)
       res.status(201).json(note)
    }catch(error) {
      
      res.status(500).json({message: "server error"})
    }
})

router.get('/:id', protect, async (req,res) => {
    const {id} = req.params

    try {
      const note = await Note.findById(id)
      if(!note) {
        return res.status(404).json({message: 'Note not found'})
      }
    }catch(error) {
     res.status(500).json({message: 'server error'})
    }
} )


router.put("/:id", protect, async(req, res) => {
    const {title, description} = req.body
    const {id} = req.params
    
     try {
       const note = await Note.findById(id)
       if(!note) {
        return res.status(404).json({message: 'Note not found'})
       }

       if(note.createdBy.toString() !== req.user._id.toString()) {
        return res.status(401).json({message: 'Not authorized'})
       }
       note.title = title || note.title
       note.description = description || note.description

       const updatedCode = await note.save()
       res.json(updatedCode)
     }catch(error) {
          res.status(500).json({message: 'server error'})
     }
   
})

router.delete('/:id', protect, async(req,res) => {
    const {id} = req.params
    try {
       console.log('id:', id)
        console.log('user:', req.user)
     const note = await Note.findById(id)
       console.log('note:', note)
     if(!note) {
        return res.status(404).json({message: 'Note not found'})
     }
     console.log("note.createdBy:", note.createdBy.toString())
     console.log("req.user._id:", req.user._id.toString())

     if (note.createdBy.toString() !== req.user._id.toString()) {
        return res.status(401).json({message: "Not authorized"})
     }
     await note.deleteOne()
     res.json({message : 'Note was deleted'})
    }catch(error) {
        res.status(500).json({message: "server error"})

    }
})
export default router