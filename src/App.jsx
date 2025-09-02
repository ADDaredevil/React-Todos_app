import React, { useState, useEffect } from 'react'
import TodoLIst from './assets/TodoLIst'
import TodoInput from './assets/TodoInput'


export default function App() {
  const [todoValue, setTodoValue] = useState("");
  const [todos, setTodos] = useState(() => {
    return JSON.parse(localStorage.getItem('todos')) || [];
  });

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);
    function addTodo(newTodo){
      setTodos([...todos,newTodo])
    }
    function handleDeleteTodo(index){
      let newTodos = todos.filter((todo,todoIndex)=>{
        return todoIndex !== index
      })
      setTodos(newTodos)
    }
    function handleEditTodo(index){
      const editedTodo = todos[index]
      setTodoValue(editedTodo)
      handleDeleteTodo(index)

    }
  return (
    <>
    <TodoInput addTodo = {addTodo} todoValue = {todoValue} setTodoValue = {setTodoValue}></TodoInput>
    <TodoLIst todos ={todos} handleDeleteTodo = {handleDeleteTodo} EditTodo = {handleEditTodo}></TodoLIst>
    </>

  )
}
