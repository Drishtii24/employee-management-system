import React, { useContext, useEffect, useState } from 'react'
import { compile } from 'tailwindcss'
import { AuthContext } from '../../context/AuthProvider'
import { toast } from 'react-toastify'
import { useTheme } from '../../context/ThemeContext'

const CreateTask = () => {

    const {isDark} = useTheme()

    const labelClass = `text-sm mb-0.5 ${isDark ? 'text-gray-300' : 'text-gray-700!'}`  
    const inputClass = `text-sm py-1 px-2 w-4/5 rounded outline-none border mb-4
        ${isDark ? 'border-gray-400 bg-transparent text-white placeholder:text-gray-300' : 'border-gray-400 bg-white text-gray-900! placeholder:text-gray-400'}`  

    const [userData, setUserData] = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [assignTo, setAssignTo] = useState('')
    const [category, setCategory] = useState('')
    const [taskDescription, setTaskDescription] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()
        
        const data = userData 
        let employeeFound = false

        data.forEach(function(elem) {
            if(assignTo.trim().toLowerCase() == elem.firstName.trim().toLowerCase()){
                const taskData = {taskTitle, taskDescription, taskDate, category, active:false, newTask:true, failed:false, completed:false}
                elem.tasks.push(taskData)
                elem.taskNumbers.newTask = elem.taskNumbers.newTask+1
                employeeFound = true 
            }
        })

        if(employeeFound) {
            setUserData([...data])
            toast.success(`Task assigned to ${assignTo}! 🎉`)
            setTaskTitle('')
            setTaskDescription('')
            setTaskDate('')
            setCategory('')
            setAssignTo('')
        } else {
            toast.error(`Employee ${assignTo} does not exist! ❌`)
        }
    }

    return (
        <div className={`p-5 mt-7 rounded transition-colors duration-300 ${isDark ? 'bg-[#2C2C2C]' : 'bg-white shadow'}`}> 
            <form onSubmit={(e) => {
                submitHandler(e)
            }} className='flex flex-wrap w-full items-start justify-between '>
                <div className='w-1/2'>
                    <div>
                        <h3 className={labelClass}>Task Title</h3>
                        <input 
                        value={taskTitle}
                        onChange={(e) => {
                            setTaskTitle(e.target.value)
                        }}
                        className={inputClass} type='text' placeholder='Make a UI design'/>
                    </div>
                    <div>
                        <h3 className={labelClass}>Date</h3>
                        <input 
                        value={taskDate}
                        onChange={(e) => {
                            setTaskDate(e.target.value)
                        }}
                        className={inputClass} type='date' />
                    </div>
                    <div>
                        <h3 className={labelClass}>Assign To</h3>
                        <input 
                        value={assignTo}
                        onChange={(e) => {
                            setAssignTo(e.target.value)
                        }}
                        className={inputClass} type='text' placeholder='employee name' />
                    </div>
                    <div>
                        <h3 className={labelClass}>Category</h3>
                        <input 
                        value={category}
                        onChange={(e) => {
                            setCategory(e.target.value)
                        }}
                        className={inputClass} type='text' placeholder='design, dev, etc.' />
                    </div>
                </div>
                
                <div className='w-2/5 flex flex-col items-start'>
                    <h3 className={labelClass}>Description</h3>
                    <textarea
                    value={taskDescription}
                    onChange={(e) => {
                        setTaskDescription(e.target.value)
                    }}
                    className={`w-full h-44 text-sm py-2 px-4 rounded outline-none border 
                        ${isDark ? 'border-gray-400 bg-transparent text-white' : 'border-gray-400 bg-white text-gray-900!'}`}>
                    </textarea>
                    <button className='w-full mt-4 text-sm rounded px-5 hover:bg-emerald-600 py-3 bg-emerald-500'>Create Task</button>
                </div>   
            </form>
        </div>
    )
}

export default CreateTask
