import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { useTheme } from '../../context/ThemeContext'

const AllTask = () => {

    const { isDark } = useTheme()
    const [userData, setUserData] = useContext(AuthContext)

    return (
        <div className={`p-5 mt-5 rounded  ${isDark ? 'bg-[#2C2C2C]' : 'bg-white shadow'}`}>
            <div className='bg-red-400 mb-2 py-2 px-4 flex justify-between rounded'>
                <h2 className='text-lg font-medium w-1/5'>Employee Name</h2>
                <h3 className='text-lg font-medium w-1/5'>New Task</h3>
                <h3 className='text-lg font-medium w-1/5'>Active Task</h3>
                <h5 className='text-lg font-medium w-1/5'>Completed</h5>
                <h5 className='text-lg font-medium w-1/5'>Failed</h5>
            </div>

            <div className=''>
                {userData.map(function(elem, idx) {
                    return (
                        <div key={idx} className={`border-2 border-emerald-600 mb-2 py-2 px-4 flex justify-between rounded ${isDark ? 'bg-transparent' : 'bg-white'}`}>
                            <h2 className={`text-lg font-medium w-1/5 ${isDark ? 'text-white' : 'text-gray-700!'}`}>{elem.firstName}</h2>
                            <h3 className='text-lg font-medium w-1/5 text-blue-400!'>{elem.taskNumbers.newTask}</h3>
                            <h5 className='text-lg font-medium w-1/5 text-yellow-400!'>{elem.taskNumbers.active}</h5>
                            <h5 className={`text-lg font-medium w-1/5 ${isDark ? 'text-white' : 'text-gray-700!'}`}>{elem.taskNumbers.completed}</h5>
                            <h5 className='text-lg font-medium w-1/5 text-red-600!'>{elem.taskNumbers.failed}</h5>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}


export default AllTask
