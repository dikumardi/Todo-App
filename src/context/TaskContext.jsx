import { createContext, useState } from "react";

export const TaskDataContent = createContext();

const TaskContext = (props) => {
   
     const [tasks, setTasks] = useState([])
      
   
        const addTask = (task, desc) => {
   
            const NewTask = { task, desc };
             setTasks([...tasks, NewTask]); 

     }
     
     const deleteTask=(i) =>{
      
      
      const copytask=[...tasks]
    copytask.splice(i,1);
    setTasks(copytask);
     }


  
  return (
    <div>
   
    <TaskDataContent.Provider value={[tasks,addTask,deleteTask,setTasks]}>
     {props.children}
    </TaskDataContent.Provider>
    
    </div>
  )
}

export default TaskContext