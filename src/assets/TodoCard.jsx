import React from 'react'

export default function TodoCard(props) {
    let { children, handleDeleteTodo, index, EditTodo } = props
    return (

        <>
            <li className='todoItem'>
                <div className='actionsContainer'>
                    <input type="checkbox" name="" id="" />
                    {children}
                    <button onClick={()=>{EditTodo(index)}}><i class="fa-solid fa-pen"></i></button>
                    <button onClick={()=>{
                        handleDeleteTodo(index)
                    }}><i class="fa-solid fa-trash"></i></button>
                </div>
            </li>
        </>

    )
}
