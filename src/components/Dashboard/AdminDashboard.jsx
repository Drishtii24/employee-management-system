import React from 'react'
import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'
import { useTheme } from '../../context/ThemeContext'

const AdminDashboard = (props) => {

  const { isDark } = useTheme()

  return (
    <div className={`min-h-screen w-full p-7 transition-colors duration-300 ${isDark ? 'bg-[#1C1C1C] text-white' : 'bg-gray-100 text-gray-900'}`}>
      <Header changeUser={props.changeUser} data={{firstName: 'Admin'}}/>
      <CreateTask />
      <AllTask />
    </div>
  )
}

export default AdminDashboard
