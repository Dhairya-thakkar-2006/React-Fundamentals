// import { createStore } from "redux";

// const reducer = (state = { count: 0 }, action) => {
//   if (action.type === "INC") return { count: state.count + 1 };
//   if (action.type === "DEC") return { count: state.count - 1 };
//   return state;
// };
// const reducer = (state={count:0}, action) => {
//   if(action.type==="INC") return {count: state.count+1};
//   if(action.type==="DEC") return {count: state.count-1};
//   return state;
// };

// export const store = createStore(reducer);
import { configureStore } from "@reduxjs/toolkit";
import users from "./userSlice";
export const store = configureStore({reducer:{users}});

