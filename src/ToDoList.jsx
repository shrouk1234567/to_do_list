import React from "react"
import { useState } from "react"
import Task from "./Task"
export default function ToDoList(){
const [tasksList,setTasksList] = useState([])


    function addTask(formDate){
        const newTaskText = formDate.get("task-input")
        const createdAt = new Date().toLocaleString();
        const newTaskObj = {
          task :newTaskText ,
          createdAt :createdAt,
          completed : false
        }
        setTasksList(function(prevTasksList){
            const newTasksList =[...prevTasksList,newTaskObj]
            
            return newTasksList
        })

    }
   function deleteTask(id){
     setTasksList(function(prevTasksList){
       const newTasksList =prevTasksList.filter(function(value,index){
        return index != id
       })
       return newTasksList
     })
   }
   function completeTask(id) {
  setTasksList(function(prevTasksList) {
    return prevTasksList.map(function(task, index) {
      if (index === id) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });
  });
}
    return(

        <div className="p-4 rounded-b-lg shadow-[0_4px_10px_rgba(88,28,135,0.6)] transition duration-300  hover:scale-105 hover:-translate-y-1 hover:shadow-[0_6px_15px_rgba(88,28,135,0.8)] bg-gradient-to-r from-pink-100 via-purple-100 to-indigo-100">
          <h1 className="text-xl">To Do List</h1>
          <form action={addTask}
          className="flex gap-4 items-center">
            <input name="task-input" type="text" placeholder="Enter Task" className="border p-3 rounded-lg"></input>
            <button>Add Task</button>
          </form>
          <br/>
          <h1 className="text-xl ">Current Tasks</h1>
          <div className="flex flex-col gap-4">
            {tasksList.map( function (taskObj,index) {
              return (<Task task={taskObj.task} 
              createdAt={taskObj.createdAt} 
              completed={taskObj.completed}
              handleDeleteTask={function(){deleteTask(index)} }
              handleComleteTask ={function(){completeTask(index)}}
              />)
            })}
          </div>
        </div>
    )
}