import { toast } from 'react-toastify'
// import Wrapper, { todocontext } from './Wrapper'
import './Read.css'
import { useContext } from 'react'
import { todocontext } from './Wrapper'
const Read = () => {
  
  const [todos , settodos] = useContext(todocontext);

      const DeleteHandler = (id)=>{
         const filteredtodo =  todos.filter((todo)=>todo.id != id)
         settodos(filteredtodo)
         toast.error("Todo deleted!",{
          autoClose:1000
         })
         
      }    
  
     const rendertodo = todos.map((todo)=>{
        return <li className='p-3 rounded mb-2 bg-gray-900 flex justify-between items-center'
         key={todo.id}> <span className=' text-xl font-thin'>{todo.title}</span>  
         <button className='font-thin text-red-400 text-sm'
          onClick={()=>DeleteHandler(todo.id)} style={{cursor:"pointer"}}>Delete</button>
         </li>
    })
    
    
   
  return (
    <div className='w-[40%] max-h-[50%] p-10'>
         <h1 className='mb-10 text-5xl font-thin' ><span className='text-pink-400'>Pending</span> Todos </h1>
         <div className='h-full overflow-y-auto'>
        <ol >{rendertodo}</ol>
         </div>
          
    </div>
  )
}

export default Read
