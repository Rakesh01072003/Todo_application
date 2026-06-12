import { useState } from "react";

const TaskManager = ()=>{
    const [input, setInput] = useState("");
    const [display, setDisplay] = useState([]);
    const[editId, setEditid] = useState();
    const handleDisplay = ()=>{
        let newTask = {id:Date.now(), task: input}
        setDisplay([...display, newTask])
        setInput("");
    }

    const handleEdit = (id, task)=>{
        setEditid(id);
     setInput(task);
    }

    const handleSave = ()=>{
        const editedTask = display.map((item)=> {
            if(item.id === editId){
                return {...item, task: input}
            }
            else{
                return item;
            }
        })
        setInput("");
        setEditid(null);
        setDisplay(editedTask);
    }
    const handleDelete = (id)=>{
     const deletedTask = display.filter((item)=> item.id !== id);
     setDisplay(deletedTask);
    }
return(
     
    <div className="container">
        <div className="input-section">
    <input className="task-input" value={input} onChange={(e)=> setInput(e.target.value)} type="text" placeholder="Enter Task" />
    <button className="add-btn" onClick={ editId?handleSave:handleDisplay}>{editId?"save":"Add"}</button>
    </div>
    <div className="task-list">
    {display.map((task)=>

         <ul>
        <li>{task.task}</li>
        <div className="btn-group">
        <button className="edit-btn" onClick={()=>handleEdit(task.id, task.task)}>Edit</button>
        <button className="delete-btn" onClick={()=>handleDelete(task.id)}>Delete</button>
        </div>
    </ul>)
}  
</div> 
</div>
);
}
export default TaskManager;