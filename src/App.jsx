import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Todo from './Todo'
import Counter from './counter'

function App() {

  const clicker = () =>{
    alert("Button clicked")
  }

  return (
    <>
      <h1>Vite + React</h1>
      <JP></JP>
      <Counter></Counter>


      {/* <Todo task = "Learning React" isdone = "true" ></Todo>
      <Todo task = "Learning Core Concepts" isdone = "true" ></Todo>
      <Todo task = "Learning deeper things" isdone = "true" ></Todo>

      <Device name="Laptop" price ="70" ></Device>
      <Device name="Mobile" price ="23" ></Device>
      <Device name="Watch" price ="5" ></Device>
      <Device name="TWS" price ="3" ></Device> */}
      <button style={{
        margin:'20px',
        border:'1px solid lightBlue',
        borderRadius:'20px'
      }} onClick={clicker}>Click me</button>
      
   
    </>
  )
}

function JP(){
  return (
    <>
      <h2>My name is <b>Jakaria Parvez</b></h2>
    </>
  )
}

function Device(props){
 
  return (
    <>
    <div>
      <h3 >This is: {props.name}, Price is: {props.price}</h3>
    </div>  
    </>
  )
}




export default App