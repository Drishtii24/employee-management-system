import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { toast } from 'react-toastify'

const NewTask = ({data}) => {

    const [userData, setUserData] = useContext(AuthContext)

    const acceptTask = () => {
        console.log("accepted")
        const updatedData = userData.map((emp) => {
            const hasTask = emp.tasks.some((t) => t.taskTitle == data.taskTitle)
            if(!hasTask) {
                return emp
            }

            const updatedTask = emp.tasks.map((task) => {
                if(task.taskTitle == data.taskTitle) {
                    return {...task, active:true, newTask:false}
                }
                return task
            })
            
            return {
                ...emp,
                tasks: updatedTask,
                taskNumbers: {
                    ...emp.taskNumbers,
                    active: emp.taskNumbers.active +1,
                    newTask: emp.taskNumbers.newTask -1
                }
            }
        })

        setUserData(updatedData)
        toast.info(`${data.taskTitle} accepted! 🚀`)
    }

    return (
        <div className='p-5 shrink-0 h-65 w-75 flex flex-col justify-between rounded-xl  bg-red-400'>
            <div className='flex items-center justify-between'>
                <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>
                {data.taskDescription}
            </p>
            <div className='mt-4'>
                <button onClick={acceptTask} className='w-full bg-green-500 rounded-sm'>Accept Task</button>
            </div>
        </div>
    )
}

export default NewTask
