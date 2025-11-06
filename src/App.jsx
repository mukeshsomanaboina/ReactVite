import React from "react";
import ClassComponent from "./Components/ClassComponent/ClassComponent";
import FunctionComponent from "./Components/FunctionComponent/FunctionComponent";
import ClassProps from "./Components/Props/ClassProps";
import Data from "./Components/Props/Data";
import FunctionProps from "./Components/Props/FunctionProps";
import DetailsData from "./Components/Props/DetailsData";

let App = () => {
  let EmployeeDetails = [
    {
      employeeName: 'Dhoni',
      isAvailable: false,
    },
    {
      employeeName:'Raina',
      isAvailable:true,
    }
  ]
  return (
    <>
    <h1>I am a app comp</h1>
    {/* <ClassComponent/>
    <FunctionComponent/>
    <Data/>
    <ClassProps userName = "Ram" and age={21}/> */}
    <FunctionProps userName = 'Ravi' and age = {23}></FunctionProps>
    <DetailsData employeesData={EmployeeDetails}/>
    </>
  )
}

export default App;




