import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Inputtodo from './components/Inputtodo'
import Todolist from './components/Todolist'

function App() {
  const [count, setCount] = useState(0)
  const [value,setValue]=useState('');
  const [addList,setAddList]=useState([])

  function changeInputValue(e){
    setValue(e.target.value)
  }

  function addListMethod(){
    if(value!=''){
    setAddList((prevValue)=>[...prevValue,value])
    setValue('')
    }
  }

  function deleteTodo(index){
    setAddList((prevTodoList)=>
      prevTodoList.filter((prevTodoList,iIndex)=>{
      return iIndex!=index;
    })
  )
  }

  console.log(addList)
  return (
    <>
      <div>
        <Header></Header>
        <Inputtodo changeInputValue={changeInputValue} value={value} addList={addListMethod}></Inputtodo>
       <Todolist addList={addList} deleteTodo={deleteTodo}></Todolist>
      </div>
    </>
  )
}

export default App
