import { useContext } from "react";
import { TaskDataContent } from "../context/TaskContext";

const ShowAllTask = () => {
  const [tasks,addTask,deleteTask,setTask] = useContext(TaskDataContent);

  // If no tasks, show a message
  if (tasks.length === 0) {
    return (
      <div className="text-center mt-10 text-xl text-red-700">
        No tasks available
      </div>
    );
  }


  const AllClear = () => {
      setTask([]);
     }
 


  return (
    <div className="m-10 text-center">
      <h1 className="text-4xl mb-6">
        Show <span className="text-blue-700 text-5xl">All</span> Tasks
      </h1>

      <div className="flex flex-wrap justify-center gap-6">
        {tasks.map((e, i) => (
          <div
            key={i}
            className="relative p-6 rounded-2xl bg-blue-400 text-white min-w-62.5 max-w-sm w-full"
          >
            {/* Delete button */}
            <button
            onClick={()=>{deleteTask(i)}}
            className=" font-bold absolute right-3 top-0 text-2xl text-red-500 active:scale-95">
              X
            </button>

            {/* Task content */}
            <h1 className="text-2xl font-semibold ">{e.task}</h1>
            <p className="mt-2 text-sm md:text-base">{e.desc}</p>


            
          </div>
        ))}
        
      </div>
      <button className=" mt-5  px-5 py-2 border rounded"
     onClick={AllClear}>Clear All</button>
    </div>
  );
};

export default ShowAllTask;
