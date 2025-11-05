import React from "react";
import ClassComponent from "./Components/ClassComponent/ClassComponent";
import FunctionComponent from "./Components/FunctionComponent/FunctionComponent";
import ClassProps from "./Components/Props/ClassProps";
import Data from "./Components/Props/Data";

let App = () => {
  return (
    <>
    <h1>I am a app comp</h1>
    <ClassComponent/>
    <FunctionComponent/>
    <Data/>
    <ClassProps userName = "Ram" and age={21}/>
    </>
  )
}

export default App;




