import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { useTheme } from '../../context/ThemeContext'

const Header = (props) => { 

  const [userName, setUserName] = useState('')
  const {isDark, toggleTheme} = useTheme()

  useEffect(() => {
    if(!props.data) {
      setUserName('Admin')
    }else {
      setUserName(props.data.firstName)
    }
  }, [props])

  const logOutUser = () => {
    localStorage.setItem('loggedInUser', '')
    props.changeUser('')
    toast.info('Logged out successfully. See you soon! 👋')
  }

  const handleToggle = () => {
    toggleTheme()
    toast.info(isDark ? '☀️ Light mode on!' : '🌙 Dark mode on!')
  }
  
  return (
    <div className='flex items-end justify-between'>
      <h1  className={`text-2xl font-medium transition-colors duration-300 ${isDark ? 'text-white' : 'text-gray-900!'}`}>
        Hello <br /> 
        <span className={`text-3xl font-semibold ${isDark ? 'text-white' : 'text-gray-900!'}`}> {userName} 👋🏼</span>
      </h1>

      <div className='flex items-center gap-4'>
        <button 
        onClick={handleToggle} 
        className={`text-2xl px-3 py-2 rounded-full transition-all duration-300 ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-300 hover:bg-gray-400'}`}>
          {isDark ? '☀️' : '🌙'}
        </button>

        <button 
        onClick={logOutUser} 
        className='bg-red-600 text-white text-lg font-medium px-5 py-2 rounded-sm'>
          Log Out
        </button>
      </div>

    </div>
  )
}

export default Header
