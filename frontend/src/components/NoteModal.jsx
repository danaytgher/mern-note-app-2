import axios from 'axios'
import React, { useEffect, useState } from 'react'

export const NoteModal = ({Editnote, isOpen, onSave, onClose }) => {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [error, setError] = useState('')


    useEffect(() => {
        setTitle(Editnote ? Editnote.title : "")
        setDescription(Editnote ? Editnote.description : "")
        setError("")
    }, [Editnote])

     const handleSubmit = async(e) => {
        e.preventDefault()
        try {
         const token = localStorage.getItem('token')
         if(!token ) {
            setError("No authentication token found. please login")
            return
         }

         const payload = { title, description}
         const config = {headers: {Authorization: `Bearer ${token}`}}
         if(Editnote) {
            const {data } = await axios.put(`/api/notes/${Editnote._id}`,
                payload, config
            )
            onSave(data)
         }else {
            const {data} = await axios.post('/api/notes', payload ,config)
            onSave(data)
         }
         setTitle('')
         setDescription('')
         setError('')
         onClose()

        }catch(err) {
          console.log('Note Save Error')
          setError('failed to save error')
        }
     }
     {! isOpen}
  return (
    <div className='fixed inset-0 bg-black/30 flex items-center justify-center 2-50'>
       <div className="bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-md">
         <h2 className='text-2xl font-semibold text-white mb-4'>{ Editnote ? "EditNote" :"Create Note"}</h2>
        {error && <p className='text-red-400 mb-4'> {error}</p>}

        <form onSubmit={handleSubmit}>
            <div className="">
                <input 
                    type='text'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder='Note Title'
                    className='w-full px-3 py-2 bg-gray-700 text-white border border-gray-600 rounded-md outline-none focus:ring-2 focus:ring-blue-500'
                />
                <div className='mt-4'>
                     <textarea 
                    type='text'
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder='Note description'
                    roe={4}
                    required
                    className='w-full px-3 py-2 bg-gray-700 text-white border border-gray-600 rounded-md outline-none focus:ring-2 focus:ring-blue-500'
                />
                </div>
                <div className='flex space-x-2'>
                    <button type='submit' className='bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700'>{Editnote ? "update" : "Create"}</button>
                    <button className='bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700' onClick={() => onClose()}>Cancel</button>
                </div>
               
            </div>
        </form>
       </div>
    </div>
  )
}
