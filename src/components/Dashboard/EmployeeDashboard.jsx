import React from 'react'
import Header from '../others/Header'
import TasklistNumber from '../others/TasklistNumber'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = (props) => {
  
  return (
    <div className='p-10 bg-icicic'>

        <Header changeUser={props.changeUser} data={props.data}/>
        <TasklistNumber data={props.data}/>
        <TaskList data={props.data}/>
    </div>
  )
}

export default EmployeeDashboard