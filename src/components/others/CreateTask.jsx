import React, { useState, useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {
  const [userData, setuserData] = useContext(AuthContext)

  const [taskTitle, settaskTitle] = useState('')
  const [taskDescription, settaskDescription] = useState('')
  const [taskDate, settaskDate] = useState('')
  const [assignTo, setassignTo] = useState('')
  const [category, setcategory] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()

    if (!taskTitle || !taskDescription || !taskDate || !assignTo || !category) {
      alert('Please fill all fields before creating a task!')
      return
    }

    const newTask = {
      title: taskTitle,
      description: taskDescription,
      date: taskDate,
      category,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    }

   
    const data = [...userData]

    data.forEach((elem) => {
      if (assignTo === elem.firstname) {
        elem.tasks.push(newTask)
        elem.taskCount.newTask = elem.taskCount.newTask + 1
      }
    })

    setuserData(data)
    localStorage.setItem('employees', JSON.stringify(data))

  
    setassignTo('')
    setcategory('')
    settaskDate('')
    settaskTitle('')
    settaskDescription('')

    alert('Task created successfully!')
  }

  return (
    <div className='bg-[#1c1c1c] mt-7 p-7'>
      <form onSubmit={submitHandler} className='flex flex-wrap w-full items-start justify-between'>
        <div className='w-1/2'>
          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
            <input
              value={taskTitle}
              onChange={(e) => settaskTitle(e.target.value)}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4'
              type='text'
              placeholder='Give task'
            />
          </div>

          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
            <input
              value={taskDate}
              onChange={(e) => settaskDate(e.target.value)}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4'
              type='date'
            />
          </div>

          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Assign To</h3>
            <input
              value={assignTo}
              onChange={(e) => setassignTo(e.target.value)}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4'
              type='text'
              placeholder='Employee Name'
            />
          </div>

          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
            <input
              value={category}
              onChange={(e) => setcategory(e.target.value)}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4'
              type='text'
              placeholder='design, dev, etc'
            />
          </div>
        </div>

        <div className='w-1/2'>
          <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
          <textarea
            value={taskDescription}
            onChange={(e) => settaskDescription(e.target.value)}
            className='w-full h-40 text-sm py-1 px-2 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4'
            cols={30}
            rows={10}
          ></textarea>
          <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'>
            Create Task
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateTask
