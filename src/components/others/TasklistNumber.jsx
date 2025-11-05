import React from 'react'

const TasklistNumber = ({data}) => {
  return (
    <div className='flex mt-10 justify-between gap-5 screen'>  
        <div className='w-[45vh] bg-red-400 px-9 py-6 rounded-xl'>
            <h2 className='text-3xl font-semibold bg-transparent'>{data.taskCount.newTask}</h2>
            <h3 className='text-xl font-medium bg-transparent'>New Task</h3>
        </div>

        <div className='w-[45vh] bg-green-400 px-9 py-6 rounded-xl'>
            <h2 className='text-3xl font-semibold bg-transparent'>{data.taskCount.completed}</h2>
            <h3 className='text-xl font-medium bg-transparent'>Completed Task</h3>
        </div>

        <div className='w-[45vh] bg-blue-400 px-9 py-6 rounded-xl'>
            <h2 className='text-3xl font-semibold bg-transparent'>{data.taskCount.active}</h2>
            <h3 className='text-xl font-medium bg-transparent'>Accepted Task</h3>
        </div>

        <div className='w-[45vh] bg-yellow-400 px-9 py-6 rounded-xl'>
            <h2 className='text-3xl font-semibold bg-transparent'>{data.taskCount.failed}</h2>
            <h3 className='text-xl font-medium bg-transparent'>Failed Task</h3>
        </div>
    </div>
  )
}

export default TasklistNumber
