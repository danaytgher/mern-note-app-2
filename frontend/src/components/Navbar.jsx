import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export const Navbar = ({user, setUser}) => {
    const navigate = useNavigate()
    const [search, setSearch] = useState('')

    const handleLogout = () => {
        localStorage.removeItem("token")
        setUser(null)
        navigate('/login')
    }
    useEffect(() => {
      if(!user) return
      const delay = setTimeout(() => {
        navigate(search.trim() ? `/?search=${encodeURIComponent(search)}` : "/")
      }, 500)
      return () => clearTimeout(delay)
    },[search, navigate, user])

   useEffect(() => {
    setSearch("")
   },[user])
  return (
    <nav className='bg-gray-900 text-white shadow-lg py-4'>
        <div className='container mx-auto flex items-center justify-between'>
            <Link to='/'>
              Notes App
            </Link>
            { user && (
            <>

            <div>
              <input 
                 type="text"
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
                 placeholder='search notes..'
                 className='w-full px-4 py-3 bg-garay-700 text-white border border-gray-600 rounded-md outline-none focus:ring-2 focus:ring-blue-500'
                 />
            </div>
                <div className='flex items-center space-x-4'>
                <span className='text-gray-300 font-medium'>{user.username}</span> 
                <button className='bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700' onClick={handleLogout}>logout</button>
            </div>  
             </>
            )}

        </div>

    </nav>
  )
}
