import React, { useState } from 'react'
import './index.css'
import { nanoid } from 'nanoid'
import Todo from './Components/Todo'

const App = () => {
//   const [todos, settodos] = useState([
//     {id:1,title:"Kaam krle bhai",isCompleted:false}
//   ])
//     const [title, settitle] = useState("")
//  const submitHandler = (e)=>{
//   e.preventDefault();
//   const newtodo = {
//     id:nanoid(),
//     title,
//     isCompleted:false
//   }
//     // const copytodos = [...todos]; // copying todos
//     // copytodos.push(newtodo)    
//     // settodos(copytodos);
//     settodos([...todos,newtodo]);
//     settitle("");
//  };
// const rendertodos = todos.map((todo)=>{
//   return <li key={todo.id}>{todo.title}</li>
// })
 

  return (
    <>
    <Todo/>
    </>
    // <div>
    //   <h1>Create Tasks</h1>
    //   <form onSubmit={submitHandler}>
    //     <input onChange={(e)=>settitle(e.target.value)}
    //     value={title}
    //      type="text" placeholder='title' />
    //     <br /> <br />
    //     <button>Create Todo</button>
    //     <hr />
    //       <h1>Pending Todos</h1>
    //       <ol>{rendertodos}</ol>
    //   </form>
    // </div>
  )
}

export default App