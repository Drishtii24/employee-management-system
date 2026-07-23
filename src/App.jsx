import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'                                                                                             
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/localStorage'
import { AuthContext } from './context/AuthProvider'
import { toast } from 'react-toastify'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useTheme } from './context/ThemeContext'

const App = () => {

  const {isDark} = useTheme()

  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData, setUserData] = useContext(AuthContext)

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    
    if(loggedInUser) {
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUserData(userData.data)
    }
  },[])

  const handleLogin = (email, password) => {
    if(email=='admin@me.com' && password=='123') {
      setUser('admin')
      localStorage.setItem('loggedInUser', JSON.stringify({role:'admin'}))
      toast.success('Welcome back, Admin! 👋')
    }else if(userData) {
      const employee = userData.find((e) => email==e.email && password==e.password)
      if(employee) {
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({role:'employee', data:employee}))
        toast.success(`Welcome back, ${employee.firstName}! 👋`)
      }
    }else {
      alert("Invalid Credentials")
      toast.error('Invalid email or password!')
    }
  }

  return (
    <>
    {!user ? <Login handleLogin={handleLogin} /> : ''}  {/*if the user is empty then open login else leave it empty that means nothing will show up */}
    {user=='admin' ? <AdminDashboard changeUser={setUser}/> : (user=='employee' ? <EmployeeDashboard changeUser={setUser} data={loggedInUserData} /> : null ) }

    <ToastContainer 
      position='top-right'
      autoClose={3000}
      hideProgressBar={false}
      closeOnClick
      pauseOnHover
      theme={isDark ? 'dark' : 'light'}
    />
    </>
  )
}

export default App
