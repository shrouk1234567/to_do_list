import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ToDoList from './ToDoList'
export default function App() {
  return (
    <div className="flex  text-center h-screen items-center justify-center ">
      <ToDoList />
    </div>
  )
}