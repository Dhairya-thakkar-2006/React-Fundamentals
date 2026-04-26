import { useDispatch,useSelector } from "react-redux";
import { add,remove,update } from "./userSlice";
import { useState } from "react";

function CrudRedux(){
  const users = useSelector(s=>s.users);
  const dispatch = useDispatch();
  const [name,setName] = useState("");

  return(
    <>
      <input value={name} onChange={e=>setName(e.target.value)}/>
      <button onClick={()=>dispatch(add({id:Date.now(),name}))}>Add</button>

      {users.map(u=>(
        <div key={u.id}>
          {u.name}
          <button onClick={()=>dispatch(remove(u.id))}>Delete</button>
          <button onClick={()=>dispatch(update({id:u.id,name:prompt("Edit",u.name)}))}>Edit</button>
        </div>
      ))}
    </>
  )
}
export default CrudRedux;
