import React from 'react'

function Todo({i,index,deleteTodo}) {
  return (
    <div className='todo'>
        <p>{i}</p>
        <div className='insideTodo'>
         <input type="checkbox"></input>
      <button onClick={()=>deleteTodo(index)}>Delete</button>
      </div>
    </div>
  )
}

export default Todo