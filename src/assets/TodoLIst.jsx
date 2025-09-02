import React from 'react'
import TodoCard from './TodoCard'

export default function TodoLIst(props) {
    let { todos } = props
    return (
        <ul className='main'>
        {todos.map((todo, todoIndex) => {
            return(
                <TodoCard {...props} index= {todoIndex}>
                    {todo}
                </TodoCard>
            )
        })}
        </ul>
    )
}
