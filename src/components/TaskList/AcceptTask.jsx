import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { toast } from 'react-toastify'

const AcceptTask = ({data}) => {

    const [userData, setUserData] = useContext(AuthContext)

    const markCompleted = () => {

        const updatedData = userData.map((emp) => {
            const hasTask = emp.tasks.some((t) => t.taskTitle == data.taskTitle)
            if(!hasTask) {
                return emp
            }

            const updatedTasks = emp.tasks.map((task) => {
                if(task.taskTitle == data.taskTitle) {
                    return {...task, completed:true, active:false, newTask:false, failed:false}
                }
                return task
            })

            return {
                ...emp, 
                tasks: updatedTasks,
                taskNumbers: {
                    ...emp.taskNumbers,
                    completed: emp.taskNumbers.completed +1,
                    active: emp.taskNumbers.active -1
                }
            }
        })

        setUserData(updatedData)
        toast.success(`${data.taskTitle} marked as completed! ✅`)
    }

    const markFailed = () => {

        const updatedData = userData.map((emp) => {
            const hasTask = emp.tasks.some((t) => t.taskTitle == data.taskTitle)
            if(!hasTask) {
                return emp
            }

            const updatedTasks = emp.tasks.map((task) => {
                if(task.taskTitle == data.taskTitle) {
                    return {...task, failed:true, active:false, newTask:false, completed:false}
                }
                return task
            })

            return {
                ...emp,
                tasks: updatedTasks,
                taskNumbers: {
                    ...emp.taskNumbers,
                    failed: emp.taskNumbers.failed +1,
                    active: emp.taskNumbers.active -1
                }
            }
        })

        setUserData(updatedData)
        toast.error(`${data.taskTitle} marked as failed! `)
    }

    return (
        <div className='p-5 shrink-0 rounded-xl bg-green-400 h-65 w-75 flex flex-col justify-between'>
            <div className='flex items-center justify-between'>
                <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>            
            <p className='text-sm mt-2'>{data.taskDescription}</p>
            <div className='flex justify-between mt-4'>
                <button onClick={markCompleted} className='bg-green-500 py-1 px-2 text-sm rounded-sm'>Mark As Completed</button>
                <button onClick={markFailed} className='bg-red-500 py-1 px-2 text-sm rounded-sm'>Mark As Failed</button>
            </div>
        </div>
    )
}

export default AcceptTask
