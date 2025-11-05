import React from 'react'

const Header = ({ changeUser }) => {
  const storedUser = localStorage.getItem('loggedInUser')
  let username = 'Admin'

  if (storedUser) {
    try {
      const parsed = JSON.parse(storedUser)
      // For employees → parsed.data.firstname
      // For admin → maybe no "data" field
      if (parsed.role === 'employee') {
        username = parsed.data?.firstname || 'Employee'
      } else {
        username = 'Admin'
      }
    } catch (err) {
      console.error('Error parsing user data:', err)
    }
  }

  const logOutUser = () => {
    localStorage.setItem('loggedInUser', '')
    changeUser('')
  }

  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-white text-2xl font-medium'>
        Hello <br />
        <span className='font-semibold text-3xl'>{username} 👋</span>
      </h1>
      <button
        onClick={logOutUser}
        className='text-white text-lg font-medium bg-red-600 rounded-sm px-5 py-2'
      >
        Log Out
      </button>
    </div>
  )
}

export default Header
