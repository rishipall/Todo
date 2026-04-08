import { nanoid } from 'nanoid';
import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { todocontext } from './Wrapper';

const Create = () => {
   const [todos , settodos] = useContext(todocontext);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();



  const submitHandler = ((data) => {
        data.iscompleted = false;
        data.id = nanoid();
   const copytodos = [...todos];
   copytodos.push(data);
   settodos(copytodos);
   toast.success("Todo created!",{
     autoClose: 1000
   })
   reset();
  })
  
  return (
    <div className=' w-[60%] p-10 mx-auto'>
      <h1 className='mb-10 text-5xl font-thin   '>Set <span className='text-red-400'>Reminder</span>  for <br /> tasks</h1>
      <form onSubmit={handleSubmit(submitHandler)}>
        <input {...register("title",{required:"Title Can't be empty"})}
         className='border-b w-full text-2xl font-thin p-2 outline-0'
         //  onChange={(e)=>settitle(e.target.value)}
         // value={title}
         type="text" placeholder='Enter Title' />
        {/* { errors && errors.title && errors.title.message &&(<small>{errors.title.message}</small>)} */}
        <small className='font-thin text-red-400'>{errors?.title?.message}</small> 
        <br /> <br />
        <button className='mt-5 cursor-pointer text-xl px-10 py-2 border rounded ' >Create Todo</button>
      </form>
    </div>
  )
}

export default Create;