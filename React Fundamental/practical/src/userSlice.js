import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name:"users",
  initialState:[],
  reducers:{
    add:(state,action)=>{state.push(action.payload)},
    remove:(state,action)=> state.filter(u=>u.id!==action.payload),
    update:(state,action)=>{
      const i = state.findIndex(u=>u.id===action.payload.id);
      state[i]=action.payload;
    }
  }
});
export const {add,remove,update} = slice.actions;
export default slice.reducer;
