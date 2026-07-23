import React, { use, useState } from 'react'
import { useTheme } from '../../context/ThemeContext'

const Login = ({handleLogin}) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const { isDark } = useTheme()

    const submitHandler = (e) => {
        e.preventDefault()
        handleLogin(email, password)

        setEmail("")
        setPassword("")
    }

    const inputClass = `border-2 border-emerald-600 rounded-full text-xl outline-none mt-3 px-5 py-3 placeholder:text-gray-400 transition-colors duration-300
        ${isDark ? 'bg-[#1C1C1C] text-white' : 'bg-white text-black!'}`

    return (
        <div className={`flex h-screen w-screen items-center justify-center transition-colors duration-300 ${isDark ? 'bg-[#1C1C1C]' : 'bg-gray-100'}`}>
            <div className={`rounded-xl border-2 border-emerald-600 p-20 ${isDark ? 'bg-[#1C1C1C]' : 'bg-gray-100'}`}>
                <form 
                onSubmit={(e) => {
                    submitHandler(e)
                }}
                className='flex flex-col items-center justify-center'>
                    <input
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value)
                    }} 
                    required 
                    className={inputClass} type='email' placeholder='Enter your email'/>
                    <input 
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value)
                    }}
                    required 
                    className={inputClass} type='password' placeholder='Enter password' /> 
                    <button className='mt-5 bg-emerald-600 rounded-full text-xl outline-none px-5 py-3 placeholder:text-white'>Log In</button>
                </form>
            </div>
        </div>
    )
}

export default Login
