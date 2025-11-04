/*import React from "react";

export default function Task({task,createdAt,handleDeleteTask,handleComleteTask}){

    return(
    <div
      className={
        completed
          ? "p-3 rounded-lg shadow flex justify-between items-center bg-green-100"
          : "p-3 rounded-lg shadow flex justify-between items-center bg-amber-50"
      }
    >
            <div>
                 <p>{task}</p>
                  <p>Created At: {createdAt}</p>
                  <button onClick={  handleDeleteTask }>Delete</button>
                  <button onClick={  handleComleteTask }>Comlete</button>
                  </div>
              </div>
    )
}*/
import React from "react";

export default function Task({ task, createdAt, completed, handleDeleteTask, handleComleteTask }) {
  return (
    <div
      className={
        completed
          ? "p-3 rounded-lg shadow flex justify-between items-center bg-blue-200"
          : "p-3 rounded-lg shadow flex justify-between items-center bg-amber-50"
      }
    >
      <div>
        <p
          className={
            completed
              ? "font-medium line-through text-gray-500"
              : "font-medium"
          }
        >
          {task}
        </p>
        <p className="text-sm text-gray-500">Created: {createdAt}</p>
      </div>

      <div className="flex gap-2">
        {completed ? (
          <button id="complete"
            onClick={handleComleteTask}
            className=" bg-gradient-to-r from-cyan-400 to-blue-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg"
          >
            Undo
          </button>
        ) : (
          <button
            onClick={handleComleteTask}
            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg"
          >
            Done
          </button>
        )}

        <button
          onClick={handleDeleteTask}
          className=" text-white px-3 py-1 rounded-lg"
        >
          Delete
        </button>
      </div>
    </div>
  );
}