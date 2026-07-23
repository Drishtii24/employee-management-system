import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'

export const AuthContext = createContext()

const AuthProvider = ({children}) => {
    
    const [userData, setUserData] = useState(null)

    useEffect(() => {
        const existing = localStorage.getItem('employees')
        if(!existing) {
            setLocalStorage()
        }
        const {employees, admin} = getLocalStorage()
        setUserData(employees)
    }, [])

    useEffect(() => {
        if(userData) {
            localStorage.setItem('employees', JSON.stringify(userData))
        }
    }, [userData])

    return (
        <div>
            <AuthContext.Provider value={[userData, setUserData]}>
                {children}
            </AuthContext.Provider>
        </div>
    )
}

export default AuthProvider
