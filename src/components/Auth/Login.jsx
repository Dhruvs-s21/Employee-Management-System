import React, { useState } from 'react'

const Login = ({handleLogin}) => {

  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')

  const submitHandler = (e)=>{
    e.preventDefault()
    handleLogin(email,password)
   
    setemail("")
    setpassword("")
    
  }

  return (
    <div className='flex h-screen w-screen items-center justify-center'>
        <div className='border-2 rounded-xl border-emerald-600 p-20'> 
            <form 
            onSubmit={(e)=>{
              submitHandler(e)
            }}
            className='flex flex-col items-center justify-center'>
                <input 
                value={email}
                onChange={(e)=>{
                  setemail(e.target.value)
                }}
                required className='text-white outline-none bg-transparent  border-2 border-emerald-600 text-xl rounded-full py-4 px-5 placeholder:text-gray-400' type="email" placeholder='Enter your Email'
                />
                <input 
                value={password}
                onChange={(e)=>{
                  setpassword(e.target.value)
                }}
                required className='text-white outline-none bg-transparent mt-4 border-2 border-emerald-600 text-xl rounded-full py-4 px-5 placeholder:text-gray-400'type="password" placeholder='Enter Password' />
                <button className='text-white outline-none border-none mt-5 bg-emerald-600 text-xl rounded-full py-4 px-5'>Log in</button>
            </form>
        </div>
    </div>
  )
}

export default Login