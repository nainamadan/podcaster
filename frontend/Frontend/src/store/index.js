// ab jaise agr user login nhi h toh usko profile ka option nhi dikhna chahiye
import {configureStore} from '@reduxjs/toolkit'
import authReducer from "./auth"
import playerReducer from './player'
const store=configureStore({
  // reducer tell initial state login false and tells final state
  reducer:{
    // auth ki help se pta chlega konsa reducer use kr rhe h hm
    auth:authReducer,
    player:playerReducer,
  },
})

export default store;

