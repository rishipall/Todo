import { nanoid } from 'nanoid'
import React, { useContext, useState } from 'react'
import Create from './Create'
import Read from './Read'
import { todocontext } from './Wrapper'

const Todo = () => {

    return (
    <div className='w-screen h-screen bg-gray-800 flex p-10 text-white'>
        <Create/>
        <hr />
        <Read/>
       
    </div>
  )
}

export default Todo