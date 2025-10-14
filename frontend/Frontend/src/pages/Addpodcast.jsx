
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Errorpage from "./Errorpage";
import Inputpodcast from '../components/Addpodcast/Inputpodcast'
import { useSelector } from "react-redux";
const Addpodcast = () => {
   const isloggedin = useSelector((state) => state.auth.isloggedin);

  return (
  <div>
      {isloggedin?<Inputpodcast />:<Errorpage/>}
  </div>
  )
}

export default Addpodcast
