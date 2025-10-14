import { createSlice } from '@reduxjs/toolkit';

// const initialState = {
//   isloggedin: false,
//   role: "user",
//   id: null,
//   token: null,
// };

const authSlice = createSlice({
  name: "auth",
  initialState:{isloggedin:false},
  // to chnage the state reducers are required
  reducers: {
    login(state, action) {
      state.isloggedin = true;
      // state.id = action.payload.id;
      // state.token = action.payload.token;
      // state.role = action.payload.role; // set role from backend
    },
    logout(state) {
      state.isloggedin = false;
      // state.id = null;
      // state.token = null;
      // state.role = "user"; // reset role
    },
  },
});
// reducers are the authactions
export const authActions = authSlice.actions;
export default authSlice.reducer;
