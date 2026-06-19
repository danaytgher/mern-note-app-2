import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { NoteModal } from './NoteModal'
import { useLocation } from 'react-router-dom'

export const Home = () => {
    const [notes, setNotes] = useState([])
    const [error, setError] = useState("")
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editNote, setEditNote] = useState(null)
    const location = useLocation()


    console.log(notes)

    useEffect(() =>{
        fetchNotes()
    },[location.search])
    const handleEdit = (note) => {
      setEditNote(note)
      setIsModalOpen(true)
    }

    const handleSaveNote = (newNote) => {
  if (editNote) {
    setNotes(
      notes.map((note) =>
        note._id === newNote._id ? newNote : note
      )
    )
  } else {
    setNotes([...notes, newNote])
  }

  setEditNote(null)
  setIsModalOpen(false)
}

    const fetchNotes = async() => {
        try {
          const token = localStorage.getItem("token")
          if(!token) {
            setError('No authentication token found. please log in')
            return
          }

          const searchParams = new URLSearchParams(location.search)
          const search = searchParams.get("search") || ""
          

          const {data} = await axios.get('/api/notes', {
            headers: {Authorization: `Bearer ${token}`}
          })
         const filteredNotes = search
          ? data.filter(
         (note) =>
        note.title.toLowerCase().includes(search.toLowerCase()) ||
        note.description.toLowerCase().includes(search.toLowerCase())
         )
         : data

      setNotes(filteredNotes)

      console.log("API RESPONSE:", data)
          
          
        }catch(error) {
           setError('failed to fetch notes')
        }
    }

    const handleDelete = async(id) => {
      try {
       const token = localStorage.getItem("token")
       if(!token) {
        setError("no authentication token found. please log in") 
        return
       }
       await axios.delete(`/api/notes/${id}`, {
        headers: {Authorization: `Bearer ${token}`}
       })
       setNotes(notes.filter((note) => note._id !== id))
      }catch(error) {
         console.log(error)
  
         setError('failed to delete note')
      }
    } 
  return (
  <div className='container mx-auto px-4 py-8 min-h-screen bg-gray-500  '>
    {error && <p className='text-red-400 mb-4'>{error} </p>}
      {isModalOpen && <NoteModal 
            isOpen={isModalOpen}
            onClose= {() => {
              setIsModalOpen(false)
              setEditNote(false)
              
            }}
            Editnote= {editNote}
            onSave={handleSaveNote}
        />
          }
      <button onClick={() => setIsModalOpen(!isModalOpen)} className='fixed bottom-6 right-6 w-14 h-14 bg-gray-800 text-white text-3xl rounded-full shadoe-lg hover:bg-gray-900 flex items-center'>
         <span className='flex items-center justify-center h-full w-full pb-1'>+</span>
      </button>
    <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3' >
       {notes.map((note) => (
        <div className="bg-gray-800 p-4 m-3 rounded-lg shadow-md " key={note._id}>
            <h3 className='text-lg font-medium text-white mb-2'>{note.title}</h3>
            <p className='text-gray-300 mb-4'>{note.description}</p>
            <p className="text-sm text-gray-400 mb-4"> {new Date(note.updatedAt).toLocaleString()}</p>
            <div className='flex-space-x-2 '>
                <button className='mx-2 bg-yellow-600 text-white px-3 py-1  rounded-md hover:bg-yellow-700' onClick={() => handleEdit(note)}>Edit</button>
                <button className='bg-red-600 text-white px-3 py-1  rounded-md hover:bg-red-700' onClick={() =>handleDelete(note._id)}>Delete</button>
            </div>
        </div>
       ))}
    </div>
</div>
  )
}
