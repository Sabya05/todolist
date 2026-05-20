import React,{useState} from "react";

import { useGSAP } from '@gsap/react';
import {gsap} from 'gsap';
import'bootstrap/dist/css/bootstrap.min.css';
function Middle() {
let[todolist, setTodolist] = useState([]);

    let savetodolist = (e) => {
        let toname = e.target.input.value;
        if (!todolist.includes(toname) ){   
            setTodolist([...todolist, toname]);
            alert("Task added successfully!");
        }
        else{ 
            alert("Task already exists!");
        }
        e.preventDefault();
    }





    let listItems = todolist.map((item, index) => {
        return (
        <TodolistItems value={item} key={index} indexNumber={index}
        todolist={todolist} 
        setTodolist={setTodolist}
        />
    )
    })

    useGSAP(()=>{
        gsap.from("h4",{y:-50,opacity:0,duration:1,delay:0.2,ease:"bounce.out"})
    })



  return (<>
    <div className="middle">
      <h4>Manage Your Tasks</h4>
      <form className="input mt-20px" onSubmit={savetodolist}>

        <input type="text" name="input" placeholder="Add a new task"required />
        <button className="add_button p-2 m-2 rounded">Add Task</button>
</form>

<div className="outerDiv d-flex flex-column align-items-center mt-4">
  <h3 className="text-white">Your Tasks</h3>

  <ul>
    {listItems}
  </ul>
</div>
      
    </div>
    </>
  );
}
export default Middle;

function TodolistItems({value,indexNumber,todolist,setTodolist}) {

let [status, setstatus] = useState(false);
    let deleterow = () => {
        
        let newtodolist = todolist.filter((item, index) => {
           return index !== indexNumber;
        })
        setTodolist(newtodolist);
    }

    let checkstatus = () => {
        setstatus(!status);
    }

  return (
   <li className={(status)?'completetodo':''} onClick={checkstatus}>{indexNumber+1}.{value}<span onClick={deleterow}>&times;</span></li>
  );
}
