import { createContext, useState } from "react";

export const TaskDataContent = createContext();

const TaskContext = (props) => {
   
     const [tasks, setTasks] = useState([])
     
   
        const addTask = (task, desc) => {
   
            const NewTask = { task, desc };
             setTasks([...tasks, NewTask]); 

     }


  
  return (
    <div>
   
    <TaskDataContent.Provider value={[tasks,addTask]}>
     {props.children}
    </TaskDataContent.Provider>
    
    </div>
  )
}

export default TaskContext