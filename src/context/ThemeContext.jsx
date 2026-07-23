import React, { createContext, useContext, useEffect, useState } from 'react'

export const ThemeContext = createContext()

export const useTheme = () => useContext(ThemeContext)

const ThemeProvider = ({ children }) => {
    const [isDark, setIsDark] = useState(() => {
        const savedTheme = localStorage.getItem('isDarkTheme')
        return savedTheme ? JSON.parse(savedTheme) : true
    })  

    useEffect(() => {
      localStorage.setItem('isDarkTheme', JSON.stringify(isDark))
    }, [isDark])
    

    const toggleTheme = () => setIsDark(prev => !prev)

    return (
        <ThemeContext.Provider value={{ isDark, toggleTheme }}>
            <div className={isDark ? 'dark' : 'light'}>
                {children}
            </div>
        </ThemeContext.Provider>
    )
}

export default ThemeProvider