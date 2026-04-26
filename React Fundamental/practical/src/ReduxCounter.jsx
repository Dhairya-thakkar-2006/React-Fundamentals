import { useSelector, useDispatch } from "react-redux";

function ReduxCounter() {
//   const count = useSelector((state) => state.count);
//   const dispatch = useDispatch();

//   return (
//     <div>
//       <h2>Redux Count: {count}</h2>
//       <button onClick={() => dispatch({ type: "INC" })}>+</button>
//       <button onClick={() => dispatch({ type: "DEC" })}>-</button>
//     </div>
//   );
    const count = useSelector(state=>state.count);
    const dispatch = useDispatch();

    return(
        <>
        <h2>{count}</h2>
        <button onClick={()=>dispatch({type:"INC"})}>+</button>
        <button onClick={()=>dispatch({type:"DEC"})}>-</button>
        </>
    )
}

export default ReduxCounter;
