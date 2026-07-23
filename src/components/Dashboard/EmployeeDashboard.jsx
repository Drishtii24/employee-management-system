import React, { useContext } from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'
import { setLocalStorage } from '../../utils/localStorage'
import { AuthContext } from '../../context/AuthProvider'
import { useTheme } from '../../context/ThemeContext'

const EmployeeDashboard = (props) => {

  const { isDark } = useTheme()
  const [userData, setUserData] = useContext(AuthContext)

  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'))
  const data = userData ? userData.find((emp) => emp.id == loggedInUser.data.id) : null
  
  if(!data) {
    return <div className='text-white p-10'>Loading....</div>
  }
  return (
    <div className={`p-10 min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#1C1C1C] text-white' : 'bg-gray-100 text-gray-900'}`}>
      <Header changeUser={props.changeUser} data={data}/>
      <TaskListNumbers data={data}/>
      <TaskList data={data}/>
    </div>
  )
}

export default EmployeeDashboard
