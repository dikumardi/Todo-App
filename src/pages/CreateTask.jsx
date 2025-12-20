import  {  useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TaskDataContent } from '../context/TaskContext'

const CreateTask = () => {
    
        const navigate = useNavigate()

      const [tasks,addTask]= useContext(TaskDataContent)

         const [task, setTask] = useState('')
         const [desc, setDesc] = useState('')

        const SubmitHandler= (e)=>{
        e.preventDefault();  

        addTask(task,desc);

        setTask('');
        setDesc('');
        }

  return (
    <div >
    <div className="bg-gray-100  p-10  flex flex-col absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  rounded-3xl ">
    <button onClick={()=>{navigate('/')}} className='absolute top-3 right-7 text-red-600 font-bold'>X</button>
        <h1 className='text-center text-4xl mb-7 whitespace-nowrap'>Add New Task</h1>

    <form 
    onSubmit={(e)=>{(SubmitHandler(e))}}
    className='w-full  rounded-2xl' >

    {/* First input */}
    <input required
    value={task}
    onChange={(e)=>{setTask(e.target.value)}}
    className='p-3 w-full border mb-7 rounded-2xl '
     type="text" 
     placeholder='Task Name*' /> 

    {/* Textarea */}
    <textarea  
    value={desc}
    onChange={(e)=>{setDesc(e.target.value)}}
     className='whitespace-nowrap p-3 w-full border mb-7 rounded-2xl '
       placeholder='Task Description'></textarea> 
 
       
    {/* Button */}
    <button
    onClick={()=>{navigate('/showalltask')}}
     className=' py-3 px-5 bg-red-700 text-white rounded-2xl active:scale-95'
    >
    Create Task</button>
    </form>
        
    
    </div>
    
    </div>
  )
}

export default CreateTask