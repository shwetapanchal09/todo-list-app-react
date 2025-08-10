import React from 'react'

function Inputtodo({changeInputValue,value,addList}) {
  return (
    <div  className='inputTodo'>
          <input type='text' onChange={changeInputValue} value={value}></input>
          <button onClick={addList}>+</button>
        </div>
  )
}

export default Inputtodo