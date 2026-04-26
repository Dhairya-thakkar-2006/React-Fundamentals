import { useRecoilState } from "recoil";
import { todoState } from "./recoilStore";
import { useState } from "react";

function TodoRecoil(){
  const [todos,setTodos] = useRecoilState(todoState);
  const [task,setTask] = useState("");

  const addTodo = () =>{
    setTodos([...todos,{id:Date.now(),text:task,done:false}]);
    setTask("");
  };

  return(
    <>
      <input value={task} onChange={e=>setTask(e.target.value)}/>
      <button onClick={addTodo}>Add</button>

      {todos.map(t=>(
        <div key={t.id}>
          <span style={{textDecoration:t.done?"line-through":""}}
            onClick={()=>setTodos(todos.map(x=>x.id===t.id?{...x,done:!x.done}:x))}
          >{t.text}</span>
          <button onClick={()=>setTodos(todos.filter(x=>x.id!==t.id))}>X</button>
        </div>
      ))}
    </>
  )
}
export default TodoRecoil;
