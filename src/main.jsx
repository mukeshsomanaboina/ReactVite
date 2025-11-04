import React from "react";
import ReactDOM from "react-dom/client";
import ClassComponent from "./Components/ClassComponent/ClassComponent";
import FunctionComponent from "./Components/FunctionComponent/FunctionComponent";
import App from "./App.jsx";
import ClassState from "./Components/State/classState.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <>
    {/* <ClassComponent /> */}
    {/* <FunctionComponent/> */}
    {/* <App/> */}
    <ClassState/>
  </>
);


























// import React from "react";
// import ReactDOM from "react-dom/client";

// let names = [
//   {name : "Ravi", age:34},
//   {name: "Dhoni", age:45},
//   {name: "Peram", age:24},
// ];

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <>
// {names.map((value)=>{
//   return <h1>{`Name:${value.name} Age:${value.age}`}</h1>
// })}
//   </>
// )