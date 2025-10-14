import { createSlice } from '@reduxjs/toolkit';
const playerSlice = createSlice({
  name: "player",
  initialState:{isplayerdiv:false,songpath:"",img:""},
  reducers: {
    setdiv(state){
state.isplayerdiv=true;
    },
    closediv(state){
      state.isplayerdiv=false;
    },
    changesong(state,action){
const pathsong=action.payload
      state.songpath=pathsong;
    },
    changeimage(state,action){
const imgofsong=action.payload
      state.img=imgofsong;
    },
  },
});
// reducers are the authactions
export const playerActions = playerSlice.actions;
export default playerSlice.reducer;
